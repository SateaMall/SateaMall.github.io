# Assistant IA du portfolio : Azure Function

Relais entre le portfolio (GitHub Pages) et l'agent Microsoft Foundry. Aucune clé : la fonction utilise son identité managée.

- `POST /api/chat` avec `{"question": "..."}` : réponse en streaming, une ligne JSON par événement.
- `GET /api/chat` : réveille la fonction, répond `{"status":"ok"}` si la configuration est bonne.

## Réglages dans Azure

- Variable `AGENT_ENDPOINT` : adresse « Responses » de l'agent.
- Identité affectée par le système activée, avec le rôle Foundry Agent Consumer sur la ressource Foundry.
- CORS : `https://sateamall.github.io` et `http://localhost:4321`.
- Mise à l'échelle : 1 instance au maximum, concurrence de 10.

## Limites

En haut de `function_app.py` : longueur des questions et des réponses, questions par minute et par visiteur, total par jour. Les compteurs sont en mémoire et repartent de zéro quand la fonction s'éteint.

## Déployer

Dans VS Code : F1, puis « Azure Functions: Deploy to Function App ».

## Tester sans Azure

    pip install -r requirements.txt httpx uvicorn
    python -m unittest discover tests
