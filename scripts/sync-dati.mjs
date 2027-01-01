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
cambia('<h1>Calcola preventivo</h1>', '<p class="altri"><a href="../specialita/">← Aggiungi altri prodotti</a></p><h1>La tua richiesta di preventivo</h1>');
cambia('<p>Scegli i prodotti, noi prepariamo tutto in casa per il tuo evento.</p>',
  '<p class="sotto">Controlla prodotti e quantità, poi inserisci i dati del tuo evento e inviaci la richiesta.</p>');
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
.prev-app .prev-head{background:var(--surface-page,#fff)!important;border-bottom:1px solid var(--linea)}
.prev-app .prev-head .hin{flex-direction:column;align-items:flex-start;gap:6px;max-width:712px;margin:0 auto;padding:28px 16px 26px!important;min-height:0!important;height:auto!important}
.prev-app .prev-head{min-height:0!important;height:auto!important;padding:0!important}
.prev-app .prev-head .tit{flex:none!important;padding:0!important;margin:0!important}
.prev-app .prev-head .tit>p{margin:0}
.prev-app .prev-head .tit>p.altri{margin-bottom:16px}
.prev-app .prev-head .tit>p.sotto{margin-top:6px}
.prev-app .prev-head .altri{margin-bottom:14px}
.prev-app .prev-head .sotto{color:var(--muted)!important;font-size:16px}
.prev-app .prev-head .altri a{color:var(--ink);font-size:13px;letter-spacing:.12em;text-transform:uppercase;text-decoration:none}
.prev-app .prev-head .occhiello{color:var(--terra);font-size:13px;letter-spacing:.16em;text-transform:uppercase;font-weight:500}
.prev-app .prev-head h1{font-size:46px;color:var(--ink)!important;line-height:1}
/* riepilogo leggero: righe pulite, quantità in un riquadro, cestino al posto di "Rimuovi" */
.prev-app aside.cart{border:1px solid var(--linea);border-radius:4px;box-shadow:none;padding:0}
.prev-app aside.cart>h2{display:none}
.prev-app .cart .lines{padding:0 22px}
.prev-app .ln{grid-template-columns:minmax(0,1fr) auto;padding:20px 0;gap:6px 12px}
.prev-app .ln .t{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:600;line-height:1.15}
.prev-app .ln .s{font-size:15px}
.prev-app .ln>.num{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:600;align-self:end;grid-row:2;grid-column:2}
.prev-app .ln>div:last-child{grid-row:2;grid-column:1/2!important;justify-content:flex-start!important;gap:10px}
.prev-app .ln .stp{height:44px;border:1px solid var(--linea);border-radius:4px;background:transparent}
.prev-app .ln .stp button{width:44px;height:42px}
.prev-app .ln .stp span{min-width:56px;font-size:16px}
.prev-app .ln .rm{font-size:0;width:36px;height:36px;color:var(--muted);text-decoration:none;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3'/%3E%3C/svg%3E") center/22px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3'/%3E%3C/svg%3E") center/22px no-repeat}
.prev-app .ln .rm:hover{color:var(--terra-d)}
.prev-app .cart .tot{padding:18px 22px 0}
.prev-app .cart .formina{margin:18px 22px 0}
@media(max-width:480px){.prev-app .cart .formina{margin:18px 18px 0}}
.prev-app .cart .iva,.prev-app .cart>p{padding:0 22px}
.prev-app .cart>.cta{margin:14px 22px 8px;width:auto}
.prev-app .cart>.azz{margin:0 22px 18px}
.prev-app .dal-sito{animation:dalSito 2.2s ease}
@keyframes dalSito{0%,40%{box-shadow:0 0 0 4px var(--terra);border-radius:16px}100%{box-shadow:0 0 0 0 transparent}}
`;
mkdirSync('src/generated', { recursive: true });
writeFileSync('src/generated/preventivo.css', radice.toString() + extra);
writeFileSync('src/generated/preventivo.html', body.trim());
console.log(`Catalogo aggiornato da ${repo}: data.json, ${n} foto e pagina /preventivo/ (src/generated).`);
