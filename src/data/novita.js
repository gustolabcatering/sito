// "Novità dal listino" in Home. Due tipi di novità:
// - con ricetta: il campo `novita` in ricette.js (la scheda porta alla pagina della ricetta);
// - senza ricetta: l'elenco qui sotto (la scheda apre "Dettagli", come in Specialità).
// `prodotto` è il nome esatto nel preventivo: foto, prezzo, resa, allergeni e "Aggiungi" vengono da lì.
// `variante` (facoltativo) è l'id della variante nel preventivo, es. tiramisù all'orzo: la scheda aggiunge quella.
// `testo` è la frase breve sotto il titolo, `breve` il nome corto per la slide della Home. Facoltativi `dal` e `al` (mese-giorno, es. '01-10').
import catalogo from './catalogo.json';
import { RICETTE } from './ricette.js';

const SENZA_RICETTA = [
  { prodotto: 'Tiramisù', variante: 4000, titolo: 'Tiramisù all’orzo', breve: 'Tiramisù all’orzo', testo: 'Il nostro tiramisù con l’orzo al posto del caffè: stessa crema al mascarpone, gusto più morbido.' },
  { prodotto: 'Crostini burro e salmone', breve: 'crostini al salmone', testo: 'Pane tostato, burro e salmone affumicato: piccoli, eleganti, pronti per l’aperitivo.' },
  { prodotto: 'Filetto di orata al cartoccio', breve: 'orata al cartoccio', testo: 'Cotto nel suo cartoccio con pomodorini, olive taggiasche e limone: morbido e profumato.' },
];

const tutti = catalogo.cat.flatMap((c) => c.groups.flatMap((g) => g.items));
/** Novità da mostrare, le più recenti per prime. Un prodotto tolto dal preventivo non compare. */
export const NOVITA = [
  ...SENZA_RICETTA.map((n) => ({ titolo: n.prodotto, ...n })),
  ...RICETTE.filter((r) => r.novita).map((r) => ({ prodotto: r.prodotto, titolo: r.titolo, testo: r.sottotitolo, ...r.novita, slug: r.slug, foto: r.foto[0].file })),
].map((n) => ({ ...n, p: tutti.find((i) => i.n === n.prodotto) })).map((n) => (n.variante && n.p ? { ...n, p: { ...n.p, desc: n.p.var?.voci.find((v) => v.id === n.variante)?.desc ?? n.p.desc } } : n)).filter((n) => n.p);
