import type { Locale } from './types';

/**
 * Typographie automatique : apostrophes courbes et espaces insécables.
 * Les textes peuvent donc être écrits avec des espaces normales dans fr.ts et en.ts.
 * Les clés href, src et id ne sont jamais modifiées.
 */
const SKIPPED_KEYS = new Set(['href', 'src', 'id']);

function fixString(text: string, locale: Locale): string {
  let out = text
    // apostrophe droite vers apostrophe typographique
    .replace(/'/g, '’')
    // un nombre ne se sépare pas du mot qui le suit (« 74 000 vérifications », « 0,2 s »)
    .replace(/(\d) (?=\p{L})/gu, '$1 ');

  if (locale === 'fr') {
    out = out
      // séparateur de milliers : espace fine insécable
      .replace(/(\d) (?=\d{3}\b)/g, '$1 ')
      // espace insécable avant les deux-points et après/avant les guillemets
      .replace(/ :/g, ' :')
      .replace(/« /g, '« ')
      .replace(/ »/g, ' »')
      // espace fine insécable avant ; ! ? %
      .replace(/ ([;!?%])/g, ' $1');
  }
  return out;
}

export function applyTypography<T>(value: T, locale: Locale, key?: string): T {
  if (typeof value === 'string') {
    return (key && SKIPPED_KEYS.has(key) ? value : fixString(value, locale)) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => applyTypography(item, locale)) as T;
  }
  if (value && typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      result[k] = applyTypography(v, locale, k);
    }
    return result as T;
  }
  return value;
}
