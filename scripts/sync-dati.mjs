// Copia il catalogo (prezzi, prodotti, menu) dal repository del preventivo.
// Uso: npm run sync-dati -- ../preventivi   (cartella del clone di gustolabcatering/preventivi)
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const repo = resolve(process.argv[2] ?? '../preventivi');
const src = resolve(repo, 'sorgente/data.json');
if (!existsSync(src)) {
  console.error(`Non trovo ${src}. Indica la cartella del repository preventivi: npm run sync-dati -- <percorso>`);
  process.exit(1);
}
copyFileSync(src, 'src/data/catalogo.json');
console.log('Catalogo aggiornato da', src, '— ricordati di copiare anche le foto nuove in public/foto/.');
