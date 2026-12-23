"""Assistant IA du portfolio : relais entre le site et l'agent Microsoft Foundry.

POST /api/chat  {"question": "..."}  -> réponse en streaming, une ligne JSON par événement
GET  /api/chat                       -> réveille la fonction et vérifie sa configuration

Les questions des visiteurs ne sont jamais écrites dans les journaux.
"""

import ipaddress
import json
import logging
import os
import re
import time
from collections import deque
from urllib.parse import parse_qsl, urlsplit, urlunsplit

import azure.functions as func
import openai
from azure.identity.aio import (
    AzureCliCredential,
    ManagedIdentityCredential,
    get_bearer_token_provider,
)
from azurefunctions.extensions.http.fastapi import JSONResponse, Request, StreamingResponse

# --- Réglages -----------------------------------------------------------------

MAX_QUESTION_CHARS = 500  # même limite que le widget
MAX_ANSWER_CHARS = 5000  # la réponse est coupée au-delà
MAX_BODY_BYTES = 8_000
QUESTIONS_PER_MINUTE = 6  # par visiteur
QUESTIONS_PER_DAY = 300  # pour tout le site
AGENT_TIMEOUT_SECONDS = 60

# Les compteurs vivent en mémoire : ils supposent une seule instance et repartent
# de zéro quand elle s'éteint. Un abus continu la garde allumée, donc il est bien limité.
# La vraie limite de coût reste le quota de tokens du modèle, réglé dans Foundry.

logger = logging.getLogger("portfolio-chat")
app = func.FunctionApp(http_auth_level=func.AuthLevel.ANONYMOUS)

# --- Limites de débit ---------------------------------------------------------


class RateLimiter:
    def __init__(self, per_minute: int, per_day: int) -> None:
        self.per_minute = per_minute
        self.per_day = per_day
        self._recent: dict[str, deque[float]] = {}
        self._day = ""
        self._today = 0

    def allow(self, visitor: str, now: float | None = None) -> bool:
        now = time.time() if now is None else now
        day = time.strftime("%Y-%m-%d", time.gmtime(now))
        if day != self._day:
            self._day, self._today = day, 0

        # Oublie les visiteurs sans question depuis une minute.
        for key in [k for k, times in self._recent.items() if times[-1] <= now - 60]:
            del self._recent[key]

        times = self._recent.get(visitor, deque())
        while times and times[0] <= now - 60:
            times.popleft()
        if len(times) >= self.per_minute or self._today >= self.per_day:
            return False

        times.append(now)
        self._recent[visitor] = times
        self._today += 1
        return True


limiter = RateLimiter(QUESTIONS_PER_MINUTE, QUESTIONS_PER_DAY)


def visitor_address(forwarded_for: str) -> str:
    """Dernière adresse publique de X-Forwarded-For : c'est Azure qui l'ajoute.

    Les premières peuvent être inventées par le visiteur, on ne s'y fie donc pas.
    """
    for part in reversed(forwarded_for.split(",")):
        part = part.strip()
        # Formes possibles : 1.2.3.4, 1.2.3.4:5678, 2001:db8::1, [2001:db8::1]:5678
        match = re.fullmatch(r"\[(.+)\](?::\d+)?|(\d+\.\d+\.\d+\.\d+)(?::\d+)?", part)
        candidate = (match.group(1) or match.group(2)) if match else part
        try:
            address = ipaddress.ip_address(candidate)
        except ValueError:
            continue
        if address.is_global:
            return str(address)
    return "inconnu"


# --- Agent Foundry ------------------------------------------------------------

_client: openai.AsyncOpenAI | None = None
_token_provider = None


def token_provider():
    global _token_provider
    if _token_provider is None:
        # Dans Azure : l'identité « affectée par le système » de la Function App.
        # Sur un PC : le compte connecté avec « az login ».
        in_azure = bool(os.environ.get("IDENTITY_ENDPOINT"))
        credential = ManagedIdentityCredential() if in_azure else AzureCliCredential()
        _token_provider = get_bearer_token_provider(credential, "https://ai.azure.com/.default")
    return _token_provider


def agent_address(endpoint: str) -> tuple[str, dict[str, str]]:
    """Accepte l'adresse « Responses » telle que Foundry la donne."""
    parts = urlsplit(endpoint.strip())
    if parts.scheme not in ("https", "http") or not parts.netloc:
        raise ValueError("AGENT_ENDPOINT absent ou invalide")
    path = parts.path.rstrip("/").removesuffix("/responses")
    query = {"api-version": "v1", **dict(parse_qsl(parts.query))}
    return urlunsplit((parts.scheme, parts.netloc, path, "", "")), query


def agent_client() -> openai.AsyncOpenAI:
    global _client
    if _client is None:
        base_url, query = agent_address(os.environ.get("AGENT_ENDPOINT", ""))
        _client = openai.AsyncOpenAI(
            base_url=base_url,
            default_query=query,
            api_key=token_provider(),
            timeout=AGENT_TIMEOUT_SECONDS,
            max_retries=1,
        )
    return _client


class CitationFilter:
    """Retire les références que File Search ajoute au texte.

    Deux formats existent : 【4:0†fichier.md】 et \\ue200filecite\\ue202turn0file3\\ue201,
    dont les séparateurs sont des caractères invisibles ou affichés comme des carrés.
    """

    OPENING = "【\ue200"
    CLOSING = "】\ue201"

    def __init__(self) -> None:
        self._inside = False

    def clean(self, text: str) -> str:
        kept = []
        for char in text:
            if char in self.OPENING:
                self._inside = True
            elif char in self.CLOSING:
                self._inside = False
            elif not self._inside:
                kept.append(char)
        return "".join(kept)


def line(event: dict) -> str:
    return json.dumps(event, ensure_ascii=False) + "\n"


# Message vide : le widget affiche alors son propre texte, dans la langue de la page.
ERROR_LINE = line({"type": "error", "message": ""})


async def answer_lines(stream):
    """Traduit les événements de l'agent dans le format attendu par le widget."""
    citations = CitationFilter()
    sent = 0
    try:
        async with stream:
            async for event in stream:
                if event.type == "response.output_text.delta":
                    text = citations.clean(event.delta)[: MAX_ANSWER_CHARS - sent]
                    if text:
                        sent += len(text)
                        yield line({"type": "token", "text": text})
                    if sent >= MAX_ANSWER_CHARS:
                        break
                elif event.type in ("response.completed", "response.incomplete"):
                    break
                elif event.type in ("response.failed", "error"):
                    logger.error("L'agent a signalé une erreur : %s", event.type)
                    yield ERROR_LINE
                    return
        yield line({"type": "done"}) if sent else ERROR_LINE
    except Exception as error:  # le flux est déjà ouvert, on ne peut plus changer le code HTTP
        logger.error("Flux de l'agent interrompu : %s", type(error).__name__)
        yield ERROR_LINE


# --- Points d'entrée ----------------------------------------------------------


def http_error(status: int, detail: str) -> JSONResponse:
    return JSONResponse({"detail": detail}, status_code=status)


async def read_question(request: Request) -> str | None:
    body = b""
    async for chunk in request.stream():
        body += chunk
        if len(body) > MAX_BODY_BYTES:
            return None
    try:
        question = json.loads(body)["question"]
    except (ValueError, KeyError, TypeError):
        return None
    if not isinstance(question, str):
        return None
    question = question.strip()
    return question if 0 < len(question) <= MAX_QUESTION_CHARS else None


async def handle_wake_up() -> JSONResponse:
    try:
        agent_client()
        await token_provider()()
    except Exception as error:
        logger.error("Configuration incomplète : %s", type(error).__name__)
        return http_error(503, "Assistant indisponible.")
    return JSONResponse({"status": "ok"}, headers={"Cache-Control": "no-store"})


async def handle_question(request: Request):
    question = await read_question(request)
    if question is None:
        return http_error(422, f"Question absente ou trop longue ({MAX_QUESTION_CHARS} caractères au maximum).")
    if not limiter.allow(visitor_address(request.headers.get("x-forwarded-for", ""))):
        return http_error(429, "Trop de questions en peu de temps.")

    try:
        # store=False : Foundry ne conserve pas la réponse dans son historique.
        stream = await agent_client().responses.create(input=question, stream=True, store=False)
    except openai.RateLimitError:
        logger.warning("Quota du modèle atteint")
        return http_error(429, "Trop de questions en peu de temps.")
    except openai.APIStatusError as error:
        logger.error("L'agent a refusé la requête : HTTP %s, code %s", error.status_code, error.code)
        return http_error(503, "Assistant indisponible.")
    except Exception as error:
        logger.error("Agent injoignable : %s", type(error).__name__)
        return http_error(503, "Assistant indisponible.")

    return StreamingResponse(
        answer_lines(stream),
        media_type="application/x-ndjson",
        headers={"Cache-Control": "no-store", "X-Accel-Buffering": "no"},
    )


@app.route(route="chat", methods=[func.HttpMethod.GET, func.HttpMethod.POST])
async def chat(req: Request):
    if req.method == "GET":
        return await handle_wake_up()
    return await handle_question(req)
