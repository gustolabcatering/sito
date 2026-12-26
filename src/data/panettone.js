// Panettone gastronomico da comporre: pagina /panettone-gastronomico/, scheda in Specialità e riquadro.
// Gusti, allergeni e posti vengono dal catalogo del preventivo (data.json, "panettone"); qui solo i colori di fondo (rgb) e il testo scuro.
// Immagini in public/panettone: cupola e uno strato per gusto (<k>-960, <k>-420), tutti con la stessa curva, così ogni strato
// si incastra in ogni posizione; "classico", "orto" e "misto" sono panettoni interi già montati.
import { CARRELLO } from '../lib/site.js';
const COLORI = {
  mortadella: [[238, 186, 176], true], salmone: [[224, 134, 98], true], salame: [[112, 34, 40], false], cotto: [[160, 80, 52], false],
  tonno: [[88, 98, 44], false], uovo: [[233, 184, 84], true], verdure: [[176, 58, 40], false],
};
const pan = CARRELLO.pan;
export const PANETTONE = pan.item;
export const POSTI = pan.posti;
export const CLASSICO = pan.classico;
export const BASE = pan.base;
export const GUSTI = pan.gusti.map((g) => {
  if (!COLORI[g.k]) throw new Error(`Panettone: manca il colore di "${g.k}" in src/data/panettone.js`);
  return { ...g, b: g.b ?? g.t, c: COLORI[g.k][0], scuro: COLORI[g.k][1] };
});
