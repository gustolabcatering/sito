// Formine da collezione di Gustino, campagna 2027. Un solo punto da cambiare ogni mese: `CORRENTE`, più titolo e scena del mese.
// Da qui si aggiornano insieme preventivo, avviso in alto, ricetta e pagina dedicata.
// La pagina è /formine/. Immagini in public/formine/: biscotto-<id>.webp, impronta-<id>.webp, formina-<id>.webp (solo quando esce) e la scena del mese.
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
// L'OFFERTA (casella nel preventivo, avviso in alto, rimando dalla ricetta, pagina completa con "Come averla").
// false = la vede solo chi apre il sito con ?prova=formine (resta accesa su quel dispositivo; ?prova=no la spegne).
//         Tutti gli altri vedono la pagina /formine/ in versione di attesa e nient'altro.
// true  = la vedono tutti, e /formine/ va anche su Google. Si accende con l'ok di Simone: formina stampata, provata e controlli chiusi.
export const ATTIVA = true; // aperta a tutti da Simone il 1/1/2027
// Supplemento in euro: compare solo nel preventivo e nella pagina dedicata.
export const PREZZO = 2;
// Formine che si possono aggiungere adesso: solo quella del mese. A luglio anche agosto (Simone, 31/12/2026).
export const ORDINABILI = CORRENTE === 7 ? [7, 8] : [CORRENTE];
export const formineOrdinabili = (u) => ORDINABILI.map((n) => {
  const f = FORMINE[n - 1];
  return { id: `2027-${String(n).padStart(2, '0')}`, n, mese: f.mese.toLowerCase(), nome: f.nome, prezzo: PREZZO, img: u(`/formine/formina-${f.id}.webp`) };
});
