// Bottoncini gourmet scontornati: pagina /bottoncini-gourmet/, schede in Specialità e riquadro.
// Gusti, prezzo, allergeni e tipi di pane vengono dal catalogo del preventivo (data.json); qui solo l'aspetto:
// ordine di comparsa, colore di fondo (rgb, preso da un ingrediente), testo scuro, pane della foto originale.
// Immagini: public/gourmet/<gusto>-<pane>-<420|700|1200>.webp. Un gusto senza voce qui resta con la sua foto normale.
import { BOTTONCINI, CARRELLO } from '../lib/site.js';
import { tramezzinoDi } from './tramezzini.js';
const ASPETTO = [
  ['Genovese', [86, 101, 47], false, 'curcuma'],
  ['Regina', [226, 168, 62], true, 'barbabietola'],
  ['Mediterraneo', [78, 48, 68], false, 'curcuma'],
  ['Vesuvio', [246, 205, 184], true, 'barbabietola'],
  ['Valtellina', [116, 34, 42], false, 'classico'],
  ['Parigino', [211, 222, 172], true, 'classico'],
  ['Montanaro', [42, 70, 62], false, 'orzo'],
  ['Tricolore', [250, 243, 230], true, 'classico'],
  ['Nobile', [176, 84, 48], false, 'curcuma'],
  ['Bosco', [82, 60, 46], false, 'curcuma'],
];
export const COLORE_PANE = { classico: '#d9a869', barbabietola: '#a3204c', curcuma: '#dba51f', orzo: '#99693f' };
export const GOURMET = ASPETTO.flatMap(([n, c, scuro, pane]) => {
  const item = BOTTONCINI[0].items.find((i) => i.gusto === n);
  return item ? [{ n, slug: n.toLowerCase(), c, scuro, pane, item, ids: CARRELLO.pani[n] }] : [];
});
/** aspetto del gusto per la scheda prodotto (undefined per tutti gli altri prodotti) */
export const gourmetDi = (item) => GOURMET.find((g) => g.n === item.gusto);
/** prodotto scontornato su fondo colorato: i gourmet, il classico (che non ha la scelta del pane) e i tramezzini */
export const scontornatoDi = (item) => {
  const g = gourmetDi(item);
  if (g) return { c: g.c, foto: `gourmet/${g.slug}-${g.pane}` };
  const t = tramezzinoDi(item);
  if (t) return { c: t.c, foto: `tramezzini/${t.foto}-${t.pane}`, mini: t.mini };
  if (item.comp) return { c: [238, 186, 176], foto: 'panettone/classico' };
  return item.n === 'Bottoncini classici' ? { c: [238, 208, 134], foto: 'gourmet/bottoncino-farcito' } : undefined;
};
