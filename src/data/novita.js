// "Novità dal listino" in Home. Due tipi di novità:
// - con ricetta: il campo `novita` in ricette.js (la scheda porta alla pagina della ricetta);
// - senza ricetta: l'elenco qui sotto (la scheda apre "Dettagli", come in Specialità).
// `prodotto` è il nome esatto nel preventivo: foto, prezzo, resa, allergeni e "Aggiungi" vengono da lì.
// `testo` è la frase breve sotto il titolo, `breve` il nome corto per la slide della Home. Facoltativi `dal` e `al` (mese-giorno, es. '01-10').
import catalogo from './catalogo.json';
import { RICETTE } from './ricette.js';

const SENZA_RICETTA = [
  { prodotto: 'Crostini burro e salmone', breve: 'Crostini al salmone', testo: 'Pane tostato, burro e salmone affumicato: piccoli, eleganti, pronti per l’aperitivo.' },
  { prodotto: 'Filetto di orata al cartoccio', breve: 'orata al cartoccio', testo: 'Cotto nel suo cartoccio con pomodorini, olive taggiasche e limone: morbido e profumato.' },
  { prodotto: 'Lasagna al salmone e zucchine', breve: 'lasagna', testo: 'Salmone, zucchine e besciamella vellutata: un primo di mare cremoso e delicato.' },
];

const tutti = catalogo.cat.flatMap((c) => c.groups.flatMap((g) => g.items));
/** Novità da mostrare, le più recenti per prime. Un prodotto tolto dal preventivo non compare. */
export const NOVITA = [
  ...SENZA_RICETTA.map((n) => ({ titolo: n.prodotto, ...n })),
  ...RICETTE.filter((r) => r.novita).map((r) => ({ prodotto: r.prodotto, titolo: r.titolo, testo: r.sottotitolo, ...r.novita, slug: r.slug, foto: r.foto[0].file })),
].map((n) => ({ ...n, p: tutti.find((i) => i.n === n.prodotto) })).filter((n) => n.p);
