import fs from 'node:fs';
import path from 'node:path';

/**
 * Lit un fichier de public/ au moment de la construction.
 * Renvoie null s'il manque (la page affiche alors un cadre de remplacement),
 * sinon ses dimensions quand c'est un PNG (pour réserver la place et éviter les décalages).
 */
export function readPublicImage(src: string): { width?: number; height?: number } | null {
  const file = path.join(process.cwd(), 'public', src);
  if (!fs.existsSync(file)) {
    console.warn(`[portfolio] Image manquante : public${src} (un cadre de remplacement est affiché)`);
    return null;
  }
  const buffer = fs.readFileSync(file);
  const isPng = buffer.length > 24 && buffer.toString('ascii', 1, 4) === 'PNG';
  if (isPng) {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  return {};
}

export function publicFileExists(src: string): boolean {
  const exists = fs.existsSync(path.join(process.cwd(), 'public', src));
  if (!exists) console.warn(`[portfolio] Fichier manquant : public${src}`);
  return exists;
}
