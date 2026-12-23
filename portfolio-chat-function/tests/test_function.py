"""Lancer depuis le dossier du projet : python -m unittest discover tests"""

import asyncio
import json
import sys
import threading
import time
import unittest
from pathlib import Path

import httpx
import uvicorn
from fastapi import FastAPI

sys.path[:0] = [str(Path(__file__).parent), str(Path(__file__).parent.parent)]
import fake_agent
import function_app as fa

AGENT_PORT, SITE_PORT = 8791, 8792
URL = f"http://127.0.0.1:{SITE_PORT}/api/chat"

site = FastAPI()
site.add_api_route("/api/chat", fa.handle_question, methods=["POST"], response_model=None)
site.add_api_route("/api/chat", fa.handle_wake_up, methods=["GET"], response_model=None)


async def fake_token() -> str:
    return "jeton-de-test"


def setUpModule():
    fa.os.environ["AGENT_ENDPOINT"] = f"http://127.0.0.1:{AGENT_PORT}/agent/openai/responses"
    fa._token_provider = fake_token
    for application, port in ((fake_agent.app, AGENT_PORT), (site, SITE_PORT)):
        server = uvicorn.Server(uvicorn.Config(application, port=port, log_level="error"))
        threading.Thread(target=server.run, daemon=True).start()
        while not server.started:
            time.sleep(0.05)


def ask(question):
    response = httpx.post(URL, json={"question": question}, timeout=20)
    return response, [json.loads(l) for l in response.text.splitlines()] if response.status_code == 200 else response.json()


class ChatTest(unittest.TestCase):
    def setUp(self):
        fa.limiter = fa.RateLimiter(1000, 1000)

    def test_answer_without_citations_and_not_stored(self):
        response, events = ask("Qu'est-ce que LetMeLens ?")
        self.assertEqual(response.headers["content-type"], "application/x-ndjson")
        self.assertEqual("".join(e.get("text", "") for e in events), "LetMeLens est une plateforme.")
        self.assertEqual(events[-1], {"type": "done"})
        sent = fake_agent.seen[-1]
        self.assertIs(sent["body"]["store"], False)
        self.assertEqual(sent["query"], {"api-version": "v1"})
        self.assertEqual(sent["auth"], "Bearer jeton-de-test")

    def test_text_arrives_progressively(self):
        times = []
        with httpx.stream("POST", URL, json={"question": "Bonjour"}, timeout=20) as response:
            for _ in response.iter_lines():
                times.append(time.time())
        self.assertGreater(times[-1] - times[0], 1)

    def test_ten_questions_at_once(self):
        async def run():
            async with httpx.AsyncClient(timeout=30) as client:
                return await asyncio.gather(*(client.post(URL, json={"question": "Bonjour"}) for _ in range(10)))

        start = time.time()
        self.assertEqual({r.status_code for r in asyncio.run(run())}, {200})
        self.assertLess(time.time() - start, 6)  # environ 18 s si elles passaient l'une après l'autre

    def test_errors_before_streaming(self):
        for payload in ({"question": "a" * 501}, {"question": "  "}, {"question": 3}, {}, []):
            self.assertEqual(httpx.post(URL, json=payload).status_code, 422)
        self.assertEqual(httpx.post(URL, content=b"pas du json").status_code, 422)
        self.assertEqual(httpx.post(URL, content=b"x" * 20_000).status_code, 422)
        self.assertEqual(ask("quota")[0].status_code, 429)
        self.assertEqual(ask("refus")[0].status_code, 503)

    def test_errors_during_streaming(self):
        for question in ("echec", "vide"):
            self.assertEqual(ask(question)[1][-1], {"type": "error", "message": ""})

    def test_long_answer_is_cut(self):
        events = ask("long")[1]
        self.assertEqual(sum(len(e.get("text", "")) for e in events), fa.MAX_ANSWER_CHARS)
        self.assertEqual(events[-1], {"type": "done"})

    def test_wake_up(self):
        self.assertEqual(httpx.get(URL).json(), {"status": "ok"})

    def test_question_never_logged(self):
        with self.assertLogs(level="DEBUG") as logs:
            fa.logger.warning("repère")
            ask("refus secret-du-visiteur")
        ours = [r.getMessage() for r in logs.records if r.name == "portfolio-chat"]
        self.assertEqual(len(ours), 2)
        # openai et httpx n'écrivent le contenu qu'au niveau DEBUG, désactivé dans Azure.
        visible = [r.getMessage() for r in logs.records if r.levelno >= 20]
        self.assertNotIn("secret-du-visiteur", " ".join(visible))


class UnitTest(unittest.TestCase):
    def test_limits(self):
        limiter = fa.RateLimiter(per_minute=2, per_day=4)
        self.assertEqual([limiter.allow("a", 1000 + i) for i in range(3)], [True, True, False])
        self.assertTrue(limiter.allow("b", 1003))
        self.assertTrue(limiter.allow("a", 1061))
        self.assertFalse(limiter.allow("c", 1062))  # total du jour atteint
        self.assertTrue(limiter.allow("c", 1000 + 86_400))

    def test_visitor_address(self):
        for header, expected in {
            "9.9.9.9, 8.8.8.8:5123": "8.8.8.8",
            "8.8.8.8:5123, 10.0.0.4": "8.8.8.8",
            "[2001:4860:4860::8888]:443": "2001:4860:4860::8888",
            "2001:4860:4860::8888": "2001:4860:4860::8888",
            "": "inconnu",
            "n'importe quoi": "inconnu",
        }.items():
            self.assertEqual(fa.visitor_address(header), expected)

    def test_citations_split_between_chunks(self):
        citations = fa.CitationFilter()
        chunks = ["Données. ", "\ue200file", "cite\ue202turn0file12\ue202turn0", "file9\ue201", " Suite 【4:0†a.md】fin."]
        self.assertEqual("".join(map(citations.clean, chunks)), "Données.  Suite fin.")

    def test_agent_address(self):
        base = "https://x.services.ai.azure.com/api/projects/p/agents/a/endpoint/protocols/openai"
        for given in (base, f"{base}/", f"{base}/responses", f" {base}/responses?api-version=v1 "):
            self.assertEqual(fa.agent_address(given), (base, {"api-version": "v1"}))
        with self.assertRaises(ValueError):
            fa.agent_address("")

    def test_azure_finds_the_function(self):
        self.assertEqual([f.get_function_name() for f in fa.app.get_functions()], ["chat"])


if __name__ == "__main__":
    unittest.main()
