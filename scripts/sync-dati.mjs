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
let html = readFileSync(join(repo, 'sorgente/src.html'), 'utf8');
const cambia = (da, a, tutte = false) => {
  if (!html.includes(da)) throw new Error(`Preventivo: non trovo "${da.slice(0, 60)}" in src.html. Aggiorna scripts/sync-dati.mjs.`);
  html = tutte ? html.split(da).join(a) : html.replace(da, a);
};
cambia('__DATA__', JSON.stringify(data).replace(/<\//g, '<\\/'));
cambia("url('foto/", "url('../foto/", true);
cambia('href="https://www.gustolab.it" target="_top" rel="noopener" aria-label="GustoLab Catering Homemade – torna al sito"',
       'href="../" aria-label="GustoLab Catering Homemade – torna al sito"');
cambia('</head>', '<meta name="robots" content="noindex, nofollow">\n</head>');
// Prodotti e menu aggiunti dalle pagine del sito (chiave "gl-sito"): entrano nel carrello del preventivo
cambia("const save=()=>{try{localStorage.setItem('gl-prev',JSON.stringify({qty,mq,nPers,F}))}catch(e){}};",
  "const save=()=>{try{localStorage.setItem('gl-prev',JSON.stringify({qty,mq,nPers,F}))}catch(e){}};\n" +
  "try{const a=JSON.parse(localStorage.getItem('gl-sito')||'null');if(a){(a.p||[]).forEach(([n,q])=>{const i=P.find(x=>x.n===n);if(i)qty[i.id]=Math.round(((qty[i.id]||0)+q)*10)/10});" +
  "(a.m||[]).forEach(([id,q])=>{if(MENU.find(x=>x.id===id))mq[id]=(mq[id]||0)+q});localStorage.removeItem('gl-sito');save()}}catch(e){}");
mkdirSync('public/preventivo', { recursive: true });
writeFileSync('public/preventivo/index.html', html);
copyFileSync(join(repo, 'logo.svg'), 'public/preventivo/logo.svg');

console.log(`Catalogo aggiornato da ${repo}: data.json, ${n} foto e pagina /preventivo/.`);
