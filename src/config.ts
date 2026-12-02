// Réglages du site, modifiables sans toucher au reste du code.

/**
 * Assistant IA (chatbot RAG de LetMeLens) affiché sur le portfolio.
 * Passer à `false` pour couper le bouton flottant et le bouton « Essayer ici »,
 * par exemple si le serveur de LetMeLens a un problème.
 */
export const CHAT_ENABLED = true;

/**
 * API publique du chatbot, appelée depuis le navigateur du visiteur.
 * TODO (Satea) : confirmer l'adresse exacte. Elle ne doit pas rediriger,
 * sinon le navigateur bloque l'appel.
 * Le serveur doit autoriser l'origine https://sateamall.github.io (CORS),
 * et http://localhost:4321 pour les tests en local.
 */
export const CHAT_API_URL = 'https://www.letmelens.com/api/chat';

/** Longueur maximale d'une question, imposée aussi par l'API (erreur 422 au-delà). */
export const CHAT_MAX_LENGTH = 500;
