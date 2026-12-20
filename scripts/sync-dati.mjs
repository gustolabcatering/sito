// Allinea il sito al preventivo: copia data.json (prodotti, prezzi, allergeni, menu) e le foto prodotti.
// Lo usa GitHub Actions a ogni pubblicazione; in locale: npm run sync-dati -- ../preventivi
import { copyFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

const repo = resolve(process.argv[2] ?? '../preventivi');
const dati = join(repo, 'sorgente/data.json');
if (!existsSync(dati)) {
  console.error(`Non trovo ${dati}. Indica la cartella del repository preventivi: npm run sync-dati -- <percorso>`);
  process.exit(1);
}
JSON.parse((await import('node:fs')).readFileSync(dati, 'utf8')); // si ferma se il file non è un JSON valido
copyFileSync(dati, 'src/data/catalogo.json');

const foto = join(repo, 'foto');
mkdirSync('public/foto', { recursive: true });
let n = 0;
for (const f of readdirSync(foto)) {
  if (!f.endsWith('.webp')) continue;
  copyFileSync(join(foto, f), join('public/foto', f));
  n++;
}
console.log(`Catalogo aggiornato da ${repo}: data.json e ${n} foto.`);
