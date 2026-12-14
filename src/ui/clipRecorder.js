/**
 * Enregistreur des petits films de la page « Arènes » (développement seulement, voir scripts/arena-clips.mjs).
 * « ?demo&arene=kawap&clip=kawap-bison&on=.bison-modal » : dès que l'élément `on` apparaît (la `skip + 1`-ième fois),
 * le plateau (son canvas) est filmé ; `after` secondes après sa disparition, le film part au script, avec la durée
 * passée sous l'annonce (`lead`), qu'il coupe.
 */
const q = new URLSearchParams(window.location.search);
const name = q.get('clip'), on = q.get('on'), after = Number(q.get('after') ?? 7), skip = Number(q.get('skip') ?? 0);
const port = q.get('port') ?? '5199';
const board = () => [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0];

let seen = 0, shown = false, rec = null, t0 = 0, done = false;
// Suivi, côté script : où en est la partie (une ligne toutes les 10 s) et les erreurs.
const say = (msg) => fetch(`http://localhost:${port}/log?m=${encodeURIComponent(msg)}`).catch(() => {});
say('chargé');
setInterval(() => say(`canvas ${board() ? `${board().width}x${board().height}` : 'absent'}, vu ${seen}, ${document.querySelector('.lv-modal, .round-modal, .init-back')?.className ?? 'aucune fenêtre'}, ${document.body.innerText.slice(0, 60).replace(/\s+/g, ' ')}`), 10000);
window.addEventListener('error', (e) => say(`erreur : ${e.message}`));
function tick() {
  if (done) return;
  const here = !!document.querySelector(on);
  if (here && !shown) {
    seen += 1;
    if (seen === skip + 1 && board()) {
      const chunks = [];
      try {
        const mime = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find((m) => MediaRecorder.isTypeSupported(m));
        rec = new MediaRecorder(board().captureStream(30), { mimeType: mime, videoBitsPerSecond: 8_000_000 });
        say(`enregistre (${mime})`);
      } catch (e) { say(`erreur : ${e.message}`); done = true; return; }
      rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      rec.onerror = (e) => say(`erreur d'enregistrement : ${e.error?.message ?? e.type}`);
      rec.onstop = () => say(`fini, ${chunks.length} morceaux`) && fetch(`http://localhost:${port}/${name}?lead=${rec.lead}`, { method: 'POST', body: new Blob(chunks, { type: 'video/webm' }) }).catch(() => {});
      rec.start(250); t0 = performance.now();
    }
  }
  if (!here && shown && rec && rec.state === 'recording' && rec.lead == null) {
    rec.lead = ((performance.now() - t0) / 1000).toFixed(2);
    say(`annonce fermée après ${rec.lead} s`);
    setTimeout(() => { done = true; rec.stop(); }, after * 1000);
  }
  shown = here;
  requestAnimationFrame(tick);
}
if (name && on) requestAnimationFrame(tick);
