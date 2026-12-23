// Réglages du site, modifiables sans toucher au reste du code.

/**
 * Assistant IA (agent Microsoft Foundry) affiché sur le portfolio.
 * Passer à `false` pour couper le bouton flottant et le bouton « Essayer ici »,
 * par exemple si la fonction Azure a un problème.
 */
export const CHAT_ENABLED = true;

/**
 * API publique du chatbot, appelée depuis le navigateur du visiteur : une fonction
 * Azure qui relaie les questions vers l'agent. Cette adresse n'est pas un secret,
 * et aucune clé Azure ne doit être ajoutée dans ce dépôt, qui est public.
 * La fonction doit autoriser l'origine https://sateamall.github.io (CORS),
 * et http://localhost:4321 pour les tests en local.
 */
export const CHAT_API_URL = 
  'https://portfolio-chat-satea-edh3escthhfzerab.francecentral-01.azurewebsites.net/api/chat';

/** Longueur maximale d'une question, imposée aussi par l'API (erreur 422 au-delà). */
export const CHAT_MAX_LENGTH = 500;
