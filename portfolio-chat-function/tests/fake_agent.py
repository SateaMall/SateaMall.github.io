"""Faux agent Foundry pour tester sans Azure et sans coût. Le texte de la question choisit le scénario."""

import asyncio
import json

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse, StreamingResponse

app = FastAPI()
seen: list[dict] = []


@app.get("/seen")
async def last_requests():
    return seen


@app.post("/agent/openai/responses")
async def responses(request: Request):
    body = await request.json()
    seen.append({"body": body, "query": dict(request.query_params), "auth": request.headers.get("authorization")})
    question = body["input"]
    if "quota" in question:
        return JSONResponse({"error": {"message": "quota", "code": "429"}}, 429, headers={"retry-after": "0"})
    if "refus" in question:
        return JSONResponse({"error": {"message": "forbidden", "code": "PermissionDenied"}}, 403)

    async def events():
        def sse(kind, **data):
            return f"event: {kind}\ndata: {json.dumps({'type': kind, 'sequence_number': 0, **data})}\n\n"

        def delta(text):
            return sse("response.output_text.delta", delta=text, item_id="m", output_index=0, content_index=0, logprobs=[])

        if "echec" in question:
            yield delta("Début")
            yield sse("error", code="server_error", message="boom", param=None)
            return
        if "vide" not in question:
            for text in ["x" * 3000] * 3 if "long" in question else ["LetMeLens ", "est une ", "plateforme", "【4:0†le", "tmelens.md】", "."]:
                yield delta(text)
                await asyncio.sleep(0.3)
        yield sse("response.completed", response={"id": "r", "object": "response", "status": "completed", "output": []})

    return StreamingResponse(events(), media_type="text/event-stream")
