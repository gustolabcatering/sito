// Formine da collezione di Gustino, campagna 2027. Un solo punto da cambiare ogni mese: `corrente`, più titolo e scena del mese.
// La pagina è /formine/. Immagini in public/formine/: biscotto-<id>.webp, impronta-<id>.webp e la scena del mese.
export const FORMINE = [
  { mese: 'Gennaio', id: 'gustino', nome: 'Gustino', titolo: 'Il primo è proprio lui, Gustino', scena: 'gennaio.webp', alt: 'La formina di Gustino, il suo biscotto di frolla e Gustino che li presenta' },
  { mese: 'Febbraio', id: 'mascherina', nome: 'Mascherina' },
  { mese: 'Marzo', id: 'uovo', nome: 'Uovo' },
  { mese: 'Aprile', id: 'fiore', nome: 'Fiore' },
  { mese: 'Maggio', id: 'cuore', nome: 'Cuore' },
  { mese: 'Giugno', id: 'sole', nome: 'Sole' },
  { mese: 'Luglio', id: 'gelato', nome: 'Gelato' },
  { mese: 'Agosto', id: 'anguria', nome: 'Anguria' },
  { mese: 'Settembre', id: 'libro', nome: 'Libro' },
  { mese: 'Ottobre', id: 'fantasma', nome: 'Fantasma' },
  { mese: 'Novembre', id: 'fungo', nome: 'Fungo' },
  { mese: 'Dicembre', id: 'albero', nome: 'Albero di Natale' },
];
// Mese in corso (1 = gennaio). I mesi fino a questo sono biscotti, i prossimi restano impronte.
export const CORRENTE = 1;
// Versione di attesa: niente supplemento, "Come averla" e avvertenze finché la formina non è stampata, provata e con gli ok.
// true = la pagina non va su Google e non è nella sitemap (vedi anche astro.config.mjs). Da togliere quando parte la pubblicità.
export const IN_PROVA = true;
