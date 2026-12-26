// Tramezzini scontornati: pagine /tramezzini/ e /tramezzini-mignon/, schede in Specialità e riquadro.
// Gusti, prezzi, allergeni e pani vengono dal catalogo del preventivo (data.json, "tramezzini"); qui solo l'aspetto:
// ordine, inizio del nome nel catalogo, titolo grande, immagine, colore di fondo (rgb) e testo scuro.
// Immagini: public/tramezzini/<foto>-<classico|integrale>-<420|700|1200>.webp
import { CARRELLO, PANI_TRAMEZZINI } from '../lib/site.js';
const ASPETTO = [
  ['Salmone', 'Salmone', 'salmone', [224, 134, 98], true],
  ['Tonno', 'Tonno', 'tonno', [88, 98, 44], false],
  ['Uovo', 'Uovo sodo', 'uovo', [233, 184, 84], true],
  ['Salame', 'Salame', 'salame', [112, 34, 40], false],
  ['Mortadella', 'Mortadella', 'mortadella', [238, 186, 176], true],
  ['Prosciutto', 'Prosciutto cotto', 'prosciutto-cotto', [160, 80, 52], false],
];
const tr = CARRELLO.tramezzini;
export const GUSTI = ASPETTO.flatMap(([inizio, titolo, foto, c, scuro]) => {
  const g = tr.gusti.find((x) => x.n.startsWith(inizio));
  return g ? [{ n: g.n, titolo, foto, c, scuro, ingredienti: [...g.n.split(' e '), ...(g.maionese ? ['Maionese'] : [])], all: [...tr.base.filter((x) => !g.senza?.includes(x)), ...g.extra] }] : [];
});
export const COLORI = { classico: '#f4e6c6', integrale: '#b88a58' };
/** I due formati: stesso tramezzino, il mignon è più piccolo */
export const FORMATI = [['Tramezzini', 'Tramezzini', false], ['Tramezzini mignon', 'Mignon', true]].flatMap(([n, t, mini]) => {
  const p = CARRELLO.p.find((x) => x.n === n);
  return p ? [{ n, t, mini, p: p.p, ids: CARRELLO.paniTramezzini[n] }] : [];
});
/** aspetto della scheda prodotto (undefined per gli altri prodotti) */
export const tramezzinoDi = (item) => {
  const f = FORMATI.find((x) => x.n === item.n);
  const v = f?.mini ? GUSTI.find((g) => g.foto === 'uovo') : GUSTI.find((g) => g.foto === 'salmone');
  return f && v ? { n: f.n, slug: f.n.toLowerCase().replace(' ', '-'), foto: v.foto, c: v.c, mini: f.mini, pane: 'classico', ids: f.ids.misto, href: f.mini ? '/tramezzini-mignon/' : '/tramezzini/', pani: PANI_TRAMEZZINI, colori: COLORI } : undefined;
};
