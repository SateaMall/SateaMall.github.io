// Logique du panneau de l'assistant IA (chargée à la première ouverture).
//
// API : GET {endpoint} réveille la fonction Azure, POST {endpoint} avec {"question": "..."}.
// Réponse en NDJSON, une ligne JSON par événement :
//   {"type":"sources", ...}          ignoré
//   {"type":"token","text":"..."}    morceau de réponse
//   {"type":"done"}                  fin normale
//   {"type":"error","message":"..."} erreur pendant la réponse
// Erreurs HTTP avant le streaming : 422 (trop long), 429 (trop de questions), 503 (indisponible).

import type { Dictionary } from '../i18n/types';

type Strings = Dictionary['chat'];
type MessageKind = 'user' | 'bot' | 'error' | 'note';

interface Elements {
  dialog: HTMLDialogElement;
  log: HTMLElement;
  examples: HTMLElement;
  status: HTMLElement;
  form: HTMLFormElement;
  input: HTMLTextAreaElement;
  count: HTMLElement;
  send: HTMLButtonElement;
  stop: HTMLButtonElement;
  launcher: HTMLElement | null;
}

let el: Elements | null = null;
let strings: Strings;
let endpoint = '';
let maxLength = 500;
let controller: AbortController | null = null;
let returnFocusTo: HTMLElement | null = null;
let panelOpen = false;
let awake = false;

const mobileQuery = window.matchMedia('(max-width: 47.99rem)');

function setup(): Elements {
  if (el) return el;
  const dialog = document.getElementById('chat-panel') as HTMLDialogElement;
  const q = <T extends Element>(selector: string) => dialog.querySelector(selector) as T;

  el = {
    dialog,
    log: q('[data-chat-log]'),
    examples: q('[data-chat-examples]'),
    status: q('[data-chat-status]'),
    form: q('[data-chat-form]'),
    input: q('[data-chat-input]'),
    count: q('[data-chat-count]'),
    send: q('[data-chat-send]'),
    stop: q('[data-chat-stop]'),
    launcher: document.querySelector('[data-chat-launcher]'),
  };
  strings = JSON.parse(dialog.dataset.strings ?? '{}') as Strings;
  endpoint = dialog.dataset.endpoint ?? '';
  maxLength = Number(dialog.dataset.max) || 500;

  const elements = el;
  q<HTMLButtonElement>('[data-chat-close]').addEventListener('click', closeChat);

  // Échap ferme le panneau, même si le focus est sorti du panneau non modal (ordinateur).
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && panelOpen) {
      event.preventDefault();
      closeChat();
    }
  });
  dialog.addEventListener('close', onClosed);

  elements.form.addEventListener('submit', (event) => {
    event.preventDefault();
    void ask(elements.input.value);
  });
  // Entrée envoie, Maj+Entrée va à la ligne.
  elements.input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      elements.form.requestSubmit();
    }
  });
  elements.input.addEventListener('input', updateCount);
  elements.stop.addEventListener('click', () => controller?.abort());
  elements.examples.querySelectorAll<HTMLButtonElement>('button[data-question]').forEach((button) => {
    button.addEventListener('click', () => void ask(button.dataset.question ?? ''));
  });

  return elements;
}

/** La fonction Azure s'éteint sans visite : on la réveille pendant que le visiteur écrit. */
function wakeUp(): void {
  if (awake) return;
  awake = true;
  // Un échec est sans conséquence : la vraie question affichera l'erreur s'il y en a une.
  fetch(endpoint).catch(() => {});
}

export function openChat(trigger: HTMLElement): void {
  const { dialog, input } = setup();
  wakeUp();
  returnFocusTo = trigger;
  if (!dialog.open) {
    // Plein écran et modal sur téléphone, panneau flottant sur ordinateur.
    if (mobileQuery.matches) dialog.showModal();
    else dialog.show();
  }
  panelOpen = true;
  document.documentElement.classList.add('chat-is-open');
  setExpanded(true);
  input.focus();
}

function closeChat(): void {
  if (el?.dialog.open) el.dialog.close();
  // L'événement « close » arrive en différé : on rend la main tout de suite.
  onClosed();
}

function onClosed(): void {
  if (!panelOpen) return;
  panelOpen = false;
  controller?.abort();
  document.documentElement.classList.remove('chat-is-open');
  setExpanded(false);
  const target = returnFocusTo?.isConnected ? returnFocusTo : el?.launcher;
  target?.focus();
}

function setExpanded(expanded: boolean): void {
  document.querySelectorAll('[data-chat-open]').forEach((button) => {
    button.setAttribute('aria-expanded', String(expanded));
  });
}

function updateCount(): void {
  if (!el) return;
  const length = el.input.value.length;
  el.count.textContent = String(length);
  el.count.parentElement?.classList.toggle('is-near', length >= maxLength * 0.9);
}

function setBusy(busy: boolean): void {
  if (!el) return;
  const hadFocus = document.activeElement === el.send || document.activeElement === el.stop;
  el.send.hidden = busy;
  el.stop.hidden = !busy;
  el.log.setAttribute('aria-busy', String(busy));
  if (hadFocus) (busy ? el.stop : el.input).focus();
}

// Markdown minimal pour les réponses du modèle : paragraphes, listes, titres,
// **gras**, *italique* et `code`. Construit en nœuds DOM, jamais en innerHTML,
// donc le texte du modèle ne peut pas injecter de HTML.
const INLINE =
  /\*\*([^\s*](?:[^*]*?[^\s*])?)\*\*|__([^\s_](?:[^_]*?[^\s_])?)__|`([^`\n]+)`|\*([^\s*](?:[^*\n]*?[^\s*])?)\*/g;

function appendInline(parent: HTMLElement, text: string): void {
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    const index = match.index ?? 0;
    if (index > last) parent.append(text.slice(last, index));
    const [, bold, boldAlt, code, italic] = match;
    let node: HTMLElement;
    if (code !== undefined) {
      node = document.createElement('code');
      node.textContent = code;
    } else if (italic !== undefined) {
      node = document.createElement('em');
      appendInline(node, italic);
    } else {
      node = document.createElement('strong');
      appendInline(node, bold ?? boldAlt ?? '');
    }
    parent.append(node);
    last = index + match[0].length;
  }
  if (last < text.length) parent.append(text.slice(last));
}

function renderMarkdown(target: HTMLElement, source: string): void {
  const blocks: HTMLElement[] = [];
  let paragraph: string[] = [];
  let list: HTMLUListElement | HTMLOListElement | null = null;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    const p = document.createElement('p');
    appendInline(p, paragraph.join('\n'));
    blocks.push(p);
    paragraph = [];
  };

  for (const line of source.replace(/\r\n?/g, '\n').split('\n')) {
    const bullet = /^\s*[-*•]\s+(.*)$/.exec(line);
    const numbered = /^\s*(\d+)[.)]\s+(.*)$/.exec(line);
    const heading = /^\s*#{1,6}\s+(.*)$/.exec(line);

    if (bullet || numbered) {
      flushParagraph();
      const tag = bullet ? 'ul' : 'ol';
      if (!list || list.localName !== tag) {
        list = document.createElement(tag);
        if (numbered && numbered[1] !== '1') list.setAttribute('start', numbered[1]);
        blocks.push(list);
      }
      const item = document.createElement('li');
      appendInline(item, bullet ? bullet[1] : (numbered?.[2] ?? ''));
      list.append(item);
    } else if (heading) {
      flushParagraph();
      list = null;
      const p = document.createElement('p');
      const strong = document.createElement('strong');
      appendInline(strong, heading[1]);
      p.append(strong);
      blocks.push(p);
    } else if (!line.trim()) {
      flushParagraph();
      list = null;
    } else {
      list = null;
      paragraph.push(line);
    }
  }
  flushParagraph();
  target.replaceChildren(...blocks);
}

function addMessage(kind: MessageKind, text: string): HTMLElement {
  const { log } = setup();
  const wrapper = document.createElement('div');
  wrapper.className = `chat-msg chat-msg-${kind}`;
  const who = document.createElement('span');
  who.className = 'sr-only';
  who.textContent = `${kind === 'user' ? strings.you : strings.assistant} `;
  const body = document.createElement('div');
  body.className = 'chat-msg-text';
  body.textContent = text;
  wrapper.append(who, body);
  log.append(wrapper);
  scrollToEnd();
  return body;
}

function scrollToEnd(): void {
  if (el) el.log.scrollTop = el.log.scrollHeight;
}

function announce(text: string): void {
  if (!el) return;
  el.status.textContent = '';
  // Petit délai pour que les lecteurs d'écran annoncent bien le nouveau texte.
  window.setTimeout(() => {
    if (el) el.status.textContent = text;
  }, 50);
}

function httpErrorMessage(status: number): string {
  if (status === 422) return strings.errors.tooLong;
  if (status === 429) return strings.errors.rateLimited;
  return strings.errors.unavailable;
}

async function ask(raw: string): Promise<void> {
  const elements = setup();
  const question = raw.trim();
  if (!question || controller) return;
  if (question.length > maxLength) {
    addMessage('error', strings.errors.tooLong);
    announce(strings.errors.tooLong);
    return;
  }

  elements.examples.hidden = true;
  addMessage('user', question);
  elements.input.value = '';
  updateCount();

  const answerEl = addMessage('bot', strings.pending);
  const answerBox = answerEl.parentElement as HTMLElement;
  answerBox.classList.add('is-pending');

  const ctrl = new AbortController();
  controller = ctrl;
  setBusy(true);

  let answer = '';
  let failure: string | null = null;

  const handleLine = (line: string): boolean => {
    const trimmed = line.trim();
    if (!trimmed) return false;
    let event: { type?: string; text?: unknown; message?: unknown };
    try {
      event = JSON.parse(trimmed);
    } catch {
      return false;
    }
    if (event.type === 'token' && typeof event.text === 'string') {
      if (!answer) answerBox.classList.remove('is-pending');
      answer += event.text;
      renderMarkdown(answerEl, answer);
      scrollToEnd();
      return false;
    }
    if (event.type === 'error') {
      failure = typeof event.message === 'string' && event.message ? event.message : strings.errors.unavailable;
      return true;
    }
    return event.type === 'done';
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/x-ndjson' },
      body: JSON.stringify({ question }),
      signal: ctrl.signal,
    });

    if (!response.ok) {
      failure = httpErrorMessage(response.status);
    } else if (!response.body) {
      failure = strings.errors.unavailable;
    } else {
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let finished = false;

      while (!finished) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let newline = buffer.indexOf('\n');
        while (newline !== -1 && !finished) {
          finished = handleLine(buffer.slice(0, newline));
          buffer = buffer.slice(newline + 1);
          newline = buffer.indexOf('\n');
        }
      }
      if (!finished) {
        buffer += decoder.decode();
        handleLine(buffer);
      } else {
        reader.cancel().catch(() => {});
      }
      if (!answer && !failure) failure = strings.errors.unavailable;
    }
  } catch {
    // Réseau coupé, CORS non autorisé ou requête annulée.
    if (!ctrl.signal.aborted) failure = strings.errors.unavailable;
  } finally {
    controller = null;
    setBusy(false);
  }

  if (ctrl.signal.aborted && !failure) {
    if (answer) {
      addMessage('note', strings.stopped);
    } else {
      answerEl.textContent = strings.stopped;
      answerBox.className = 'chat-msg chat-msg-note';
    }
    announce(strings.stopped);
    return;
  }

  if (failure) {
    if (answer) {
      addMessage('error', failure);
    } else {
      answerEl.textContent = failure;
      answerBox.className = 'chat-msg chat-msg-error';
    }
    announce(failure);
    return;
  }

  // Texte rendu (sans les astérisques) pour les lecteurs d'écran.
  announce(answerEl.innerText || answer);
}
