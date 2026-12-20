// Allinea il sito al preventivo (repository gustolabcatering/preventivi):
// - copia data.json (prodotti, prezzi, allergeni, menu) e le foto prodotti;
// - costruisce la pagina /preventivo/ del sito partendo da sorgente/src.html del preventivo,
//   con poche modifiche (percorsi delle foto, logo che torna al sito, noindex, aggiunte dal sito).
// Lo usa GitHub Actions a ogni pubblicazione; in locale: npm run sync-dati -- ../preventivi
import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

const repo = resolve(process.argv[2] ?? '../preventivi');
const dati = join(repo, 'sorgente/data.json');
if (!existsSync(dati)) {
  console.error(`Non trovo ${dati}. Indica la cartella del repository preventivi: npm run sync-dati -- <percorso>`);
  process.exit(1);
}
const data = JSON.parse(readFileSync(dati, 'utf8')); // si ferma se il file non è un JSON valido
copyFileSync(dati, 'src/data/catalogo.json');

const foto = join(repo, 'foto');
mkdirSync('public/foto', { recursive: true });
let n = 0;
for (const f of readdirSync(foto)) {
  if (!f.endsWith('.webp')) continue;
  copyFileSync(join(foto, f), join('public/foto', f));
  n++;
}

// ---- Pagina /preventivo/ ----
// Dal src.html del preventivo si prendono CSS, markup e script; la pagina src/pages/preventivo.astro
// li mette dentro il layout del sito (stesso header e footer). Il CSS viene "chiuso" dentro .prev-app
// per non toccare il resto del sito; niente tema scuro (il sito non lo ha).
let html = readFileSync(join(repo, 'sorgente/src.html'), 'utf8');
const cambia = (da, a, tutte = false) => {
  if (!html.includes(da)) throw new Error(`Preventivo: non trovo "${da.slice(0, 60)}" in src.html. Aggiorna scripts/sync-dati.mjs.`);
  html = tutte ? html.split(da).join(a) : html.replace(da, a);
};
// Il carrello del sito (src/lib/site.js, CARRELLO) usa lo stesso ordine dei prodotti del preventivo:
// se queste righe cambiano nel preventivo, va aggiornato anche il sito.
for (const riga of ["if(c.c==='Salato')s.groups.push(bott);", "SEZ.forEach(s=>s.groups.forEach(g=>g.items.forEach(i=>{i.id=P.length;", "bott.items.push({n:'Bottoncini classici'", "bott.items.push({n:'Bottoncini gourmet '+g"]) {
  if (!html.includes(riga)) throw new Error(`Preventivo: è cambiato l'ordine dei prodotti ("${riga.slice(0, 40)}…"). Aggiorna CARRELLO in src/lib/site.js.`);
}
cambia('__DATA__', JSON.stringify(data).replace(/<\//g, '<\\/'));
cambia("url('foto/", "url('../foto/", true);
cambia('<div class="wrap">', '<div class="pwrap">');
cambia('<div class="grid">', '<div class="pgrid">', true);
cambia('<header><div class="hin">', '<div class="prev-head"><div class="hin">');
// Nel sito questa pagina è solo riepilogo e invio: i prodotti si scelgono nelle pagine Specialità e Menu buffet
cambia('<h1>Calcola preventivo</h1>', '<h1>Riepilogo e invio</h1>');
cambia('<p>Scegli i prodotti, noi prepariamo tutto in casa per il tuo evento.</p>',
  '<p>Controlla prodotti e quantità, poi inserisci i dati del tuo evento e inviaci la richiesta.</p><p class="altri"><a href="../specialita/">← Aggiungi altri prodotti</a> · <a href="../menu-buffet/">Menu buffet</a></p>');
// Prodotti e menu aggiunti dalle pagine del sito (chiave "gl-sito"): entrano nel carrello del preventivo
cambia("const save=()=>{try{localStorage.setItem('gl-prev',JSON.stringify({qty,mq,nPers,F}))}catch(e){}};",
  "const save=()=>{try{localStorage.setItem('gl-prev',JSON.stringify({qty,mq,nPers,F}))}catch(e){}};\n" +
  "try{const a=JSON.parse(localStorage.getItem('gl-sito')||'null');if(a){(a.p||[]).forEach(([n,q])=>{const i=P.find(x=>x.n===n);if(i)qty[i.id]=Math.round(((qty[i.id]||0)+q)*10)/10});" +
  "(a.m||[]).forEach(([id,q])=>{if(MENU.find(x=>x.id===id))mq[id]=(mq[id]||0)+q});localStorage.removeItem('gl-sito');save()}}catch(e){}");

const head = html.slice(0, html.indexOf('<body>'));
let body = html.slice(html.indexOf('<body>') + 6, html.lastIndexOf('</body>'));
// la testata del preventivo si chiudeva con </header>: diventa un div; via il logo (c'è quello del sito)
body = body.replace('</div></header>', '</div></div>');
body = body.replace(/<a class="logo"[\s\S]*?<\/a>\s*/, '');
const css = [];
const prendiStili = (t) => t.replace(/<style>([\s\S]*?)<\/style>/g, (_, c) => (css.push(c), ''));
prendiStili(head);
body = prendiStili(body);
// Link con #sezione (es. dal riquadro di Natale in Home): il catalogo è disegnato dallo script,
// quindi lo scorrimento alla sezione si fa dopo, con un breve risalto.
body += `
<script>{const h=decodeURIComponent(location.hash.slice(1));const el=h&&document.getElementById(h);
if(el){requestAnimationFrame(()=>{el.scrollIntoView({block:'start'});el.classList.add('dal-sito');setTimeout(()=>el.classList.remove('dal-sito'),2200)})}}</script>`;

const { default: postcss } = await import('postcss');
const radice = postcss.parse(css.join('\n'));
radice.walkRules((r) => {
  if (r.parent?.type === 'atrule' && /keyframes/.test(r.parent.name)) return;
  const sel = r.selectors
    .filter((x) => !x.includes('[data-tema=dark]'))
    .map((x) => x
      .replace(/\.wrap(?![\w-])/g, '.pwrap').replace(/\.grid(?![\w-])/g, '.pgrid')
      .replace(/(^|[\s,>+~])header(?![\w-])/g, '$1.prev-head'))
    .map((x) => {
      if (/^(:root|html|body)$/.test(x)) return '.prev-app';
      if (x.startsWith('html ') || x.startsWith('body ')) return '.prev-app ' + x.slice(5);
      return '.prev-app ' + x;
    });
  if (!sel.length) r.remove(); else r.selectors = sel;
});
const extra = `
/* aggiunte per il sito: sotto la testata fissa del sito, niente pulsante tema */
.prev-app{min-height:60vh}
.prev-app .tema{display:none}
.prev-app .prev-head{background:var(--tl)}
.prev-app .prev-head,.prev-app .prev-head h1{color:var(--terra-d)}
.prev-app .prev-head .srch input{background:#fff;border:1px solid var(--linea)}
.prev-app nav.side,.prev-app aside.cart{top:calc(var(--header-h) + 16px);max-height:calc(100vh - var(--header-h) - 32px)}
.prev-app .chips{top:var(--header-h)}
/* solo riepilogo: niente catalogo, carrello al centro su tutte le misure */
.prev-app .srch,.prev-app nav.side,.prev-app #main,.prev-app #bar,.prev-app .chips{display:none!important}
.prev-app .pwrap{grid-template-columns:minmax(0,680px)!important;justify-content:center;padding:24px 16px 120px!important}
.prev-app aside.cart{display:flex!important;position:static;max-height:none}
.prev-app .prev-head .altri{margin-top:8px}
.prev-app .prev-head .altri a{color:var(--terra-d);font-weight:500}
.prev-app .dal-sito{animation:dalSito 2.2s ease}
@keyframes dalSito{0%,40%{box-shadow:0 0 0 4px var(--terra);border-radius:16px}100%{box-shadow:0 0 0 0 transparent}}
`;
mkdirSync('src/generated', { recursive: true });
writeFileSync('src/generated/preventivo.css', radice.toString() + extra);
writeFileSync('src/generated/preventivo.html', body.trim());
console.log(`Catalogo aggiornato da ${repo}: data.json, ${n} foto e pagina /preventivo/ (src/generated).`);
