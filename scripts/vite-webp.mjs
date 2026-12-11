/**
 * Allègement du build : les PNG du jeu compilé (dist/assets) passent en WebP.
 *
 * Les sources restent en PNG (src/assets), sans perte, et les scripts de découpe n'ont rien à changer : la
 * conversion se fait après l'écriture du build. Chaque `nom-empreinte.png` devient `nom-empreinte.webp`, et ses
 * mentions dans le JS, le CSS et le HTML sont réécrites. Un PNG que le WebP n'allège pas reste tel quel.
 *
 * Qualité 90, transparence sans perte : les bords détourés des héros restent nets, et le jeu peut encore lire la
 * transparence des images (détourage, mesure des marges).
 *
 * Les conversions sont gardées dans node_modules/.cache/webp (le nom porte l'empreinte du PNG) : un build suivant
 * ne convertit que les images nouvelles ou modifiées.
 */
import { readdir, readFile, writeFile, unlink, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const QUALITY = 90;
const CACHE = path.resolve('node_modules/.cache/webp');

async function convert(file) {
  const name = path.basename(file), cached = path.join(CACHE, name.replace(/\.png$/, '.webp'));
  const png = await readFile(file);
  let webp;
  if (existsSync(cached)) webp = await readFile(cached);
  else {
    webp = await sharp(png, { limitInputPixels: false }).webp({ quality: QUALITY, alphaQuality: 100, effort: 4 }).toBuffer();
    await writeFile(cached, webp);
  }
  if (webp.length >= png.length) return null;
  await writeFile(file.replace(/\.png$/, '.webp'), webp);
  await unlink(file);
  return { name, before: png.length, after: webp.length };
}

export default function webpBuild() {
  let outDir;
  return {
    name: 'mdh-webp',
    apply: 'build',
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir); },
    async closeBundle() {
      const t0 = Date.now();
      await mkdir(CACHE, { recursive: true });
      const assets = path.join(outDir, 'assets');
      const pngs = (await readdir(assets)).filter((f) => f.endsWith('.png')).map((f) => path.join(assets, f));
      const done = [];
      let next = 0;
      const worker = async () => {
        while (next < pngs.length) { const r = await convert(pngs[next++]); if (r) done.push(r); }
      };
      await Promise.all(Array.from({ length: Math.max(2, availableParallelism()) }, worker));
      // Mentions des fichiers convertis : `nom-empreinte.png` → `.webp`.
      const renamed = new Set(done.map((d) => d.name));
      const texts = [path.join(outDir, 'index.html'), ...(await readdir(assets)).filter((f) => /\.(js|css|html)$/.test(f)).map((f) => path.join(assets, f))];
      for (const f of texts) {
        if (!existsSync(f)) continue;
        const src = await readFile(f, 'utf8');
        const out = src.replace(/[\w.-]+\.png/g, (m) => (renamed.has(m) ? m.replace(/\.png$/, '.webp') : m));
        if (out !== src) await writeFile(f, out);
      }
      const before = done.reduce((n, d) => n + d.before, 0), after = done.reduce((n, d) => n + d.after, 0);
      const mb = (n) => `${(n / 1048576).toFixed(0)} Mo`;
      console.log(`\n[webp] ${done.length}/${pngs.length} PNG en WebP : ${mb(before)} → ${mb(after)} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    },
  };
}
