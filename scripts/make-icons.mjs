/**
 * Icônes de l'application installable (PWA), tirées de l'icône du jeu : le diamant violet d'expérience, plein cadre
 * (src/assets/ui/icone-jeu.png, prompt dans docs/prompts-logo.md).
 * Sortie : public/icons/ (192, 512, 512 « maskable » avec marge de sécurité, 180 pour iOS, 48 pour l'onglet).
 * À relancer si l'icône change : node scripts/make-icons.mjs
 */
import sharp from 'sharp';

const SRC = 'src/assets/ui/icone-jeu.png';
const OUT = 'public/icons';

/** `round` : coins arrondis (transparents). `pad` : marge autour de l'image, remplie de la couleur de ses coins. */
async function icon(size, file, { pad = 0, round = true } = {}) {
  const inner = Math.round(size * (1 - pad * 2));
  const art = await sharp(SRC).resize(inner, inner).toBuffer();
  const { data } = await sharp(SRC).extract({ left: 4, top: 4, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
  let img = sharp({ create: { width: size, height: size, channels: 4, background: { r: data[0], g: data[1], b: data[2], alpha: 1 } } })
    .composite([{ input: art, gravity: 'center' }]).png();
  if (round) {
    const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * 0.18}"/></svg>`);
    img = sharp(await img.toBuffer()).composite([{ input: mask, blend: 'dest-in' }]).png();
  }
  await img.toFile(`${OUT}/${file}`);
}

await icon(512, 'icon-512.png');
await icon(192, 'icon-192.png');
// Maskable : Android découpe l'icône (cercle, goutte…) ; le diamant et ses éclats restent dans la zone sûre.
await icon(512, 'maskable-512.png', { pad: 0.08, round: false });
// iOS arrondit lui-même : image pleine, sans transparence.
await icon(180, 'apple-touch-icon.png', { round: false });
await icon(48, 'favicon-48.png');
console.log('Icônes écrites dans', OUT);
