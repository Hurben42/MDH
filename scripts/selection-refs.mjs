/**
 * Prépare les images de référence à joindre au générateur pour les animations de sélection
 * (docs/prompts-animations-selection.md) : l'illustration validée de chaque héros (`<héros>-se.png`) posée sur un fond
 * magenta uni (#FF00FF), avec une marge. Beaucoup d'outils affichent la transparence en noir, blanc ou damier et la
 * recopient : un fond uni magenta va dans le sens du prompt.
 *
 *   node scripts/selection-refs.mjs [dossier de sortie]      (défaut : ./references-selection)
 *
 * Fichiers produits : <faction>-<héros>.png, un par héros.
 */
import { readdirSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HEROES = join(ROOT, 'src/assets/heroes');
const out = resolve(process.argv[2] ?? 'references-selection');
mkdirSync(out, { recursive: true });

let n = 0;
for (const faction of readdirSync(HEROES).sort()) {
  const dir = join(HEROES, faction);
  if (!statSync(dir).isDirectory()) continue; // .DS_Store et autres fichiers
  for (const file of readdirSync(dir).filter((f) => f.endsWith('-se.png')).sort()) {
    const hero = file.replace(/-se\.png$/, '');
    // Rogné au plus juste, puis une marge de 8 % autour du héros.
    const { data, info } = await sharp(join(dir, file)).trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true });
    const pad = Math.round(Math.max(info.width, info.height) * 0.08);
    await sharp(data)
      .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .flatten({ background: '#ff00ff' })
      .png({ compressionLevel: 9 })
      .toFile(join(out, `${faction}-${hero}.png`));
    n++;
  }
}
console.log(`${n} références écrites dans ${out}`);
