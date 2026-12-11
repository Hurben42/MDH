/**
 * Icônes de l'application installable (PWA) : le logo du jeu sur un fond sombre, carré.
 * Sortie : public/icons/ (192, 512, 512 « maskable » avec marge de sécurité, 180 pour iOS, 48 pour l'onglet).
 * À relancer si le logo change : node scripts/make-icons.mjs
 */
import sharp from 'sharp';

const LOGO = 'src/assets/ui/logo.png';
const OUT = 'public/icons';

async function icon(size, file, { pad = 0.1, round = true } = {}) {
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <defs><radialGradient id="g" cx="50%" cy="42%" r="65%"><stop offset="0" stop-color="#5a3a1c"/><stop offset="1" stop-color="#140b05"/></radialGradient></defs>
    <rect width="${size}" height="${size}" rx="${round ? size * 0.18 : 0}" fill="url(#g)"/></svg>`);
  const inner = Math.round(size * (1 - pad * 2));
  const logo = await sharp(LOGO).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  await sharp(bg).composite([{ input: logo, gravity: 'center' }]).png().toFile(`${OUT}/${file}`);
}

await icon(512, 'icon-512.png');
await icon(192, 'icon-192.png');
// Maskable : Android découpe l'icône (cercle, goutte…) ; le logo reste dans la zone sûre (80 % du centre).
await icon(512, 'maskable-512.png', { pad: 0.18, round: false });
await icon(180, 'apple-touch-icon.png', { pad: 0.08, round: false });
await icon(48, 'favicon-48.png', { pad: 0.02 });
console.log('Icônes écrites dans', OUT);
