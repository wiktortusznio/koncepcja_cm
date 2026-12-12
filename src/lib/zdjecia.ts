// Sprawdza przy budowaniu, czy zdjęcie jest w public/zdjecia/.
// Brakujące zdjęcia po prostu się nie pokazują; po wgraniu pliku pojawią się same.
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'public', 'zdjecia');
const ROZSZERZENIA = ['webp', 'jpg', 'jpeg', 'png', 'JPG', 'JPEG', 'WEBP'];

export function plikZdjecia(nazwa?: string): string | null {
  if (!nazwa) return null;
  const base = nazwa.replace(/\.(jpe?g|png|webp)$/i, '');
  for (const ext of ROZSZERZENIA) {
    if (fs.existsSync(path.join(DIR, `${base}.${ext}`))) return `${base}.${ext}`;
  }
  return null;
}

export const maZdjecie = (nazwa?: string) => plikZdjecia(nazwa) !== null;
export const katalogZdjec = DIR;
