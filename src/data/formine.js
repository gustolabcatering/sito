// Formine da collezione di Gustino, campagna 2027. Il mese cambia da solo (Simone, 1/1/2027): vedi CORRENTE più sotto.
// Per una formina nuova: titolo, scena, alt e, solo dopo l'ok di Simone, `pronta: true`. Si può fare in anticipo: esce il 1° del suo mese.
// Da qui si aggiornano insieme preventivo, avviso in alto, ricetta e pagina dedicata.
// La pagina è /formine/. Immagini in public/formine/: biscotto-<id>.webp, impronta-<id>.webp, formina-<id>.webp (solo quando esce) e la scena del mese.
export const FORMINE = [
  { mese: 'Gennaio', id: 'gustino', nome: 'Gustino', pronta: true, titolo: 'Il primo è proprio lui, Gustino', scena: 'gennaio.webp', alt: 'La formina di Gustino, il suo biscotto di frolla e Gustino che li presenta' },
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
// È il mese di oggi a Roma, ma solo se la sua formina è `pronta` e completa; altrimenti resta l'ultima pronta. Dopo il 2027 resta dicembre.
// Il sito si ricostruisce ogni ora dalle 7: il cambio si vede il 1° del mese verso le 7:20. Prova: PROVA_DATA=2027-02-01T12:00:00+01:00 npx astro build
const [anno, meseOggi] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit' })
  .format(new Date(process.env.PROVA_DATA ?? Date.now())).split('-').map(Number);
const limite = anno < 2027 ? 1 : anno > 2027 ? 12 : meseOggi;
const completa = (f) => f.pronta === true && f.titolo && f.scena && f.alt;
export const CORRENTE = FORMINE.reduce((c, f, i) => (i < limite && completa(f) ? i + 1 : c), 1);
// L'OFFERTA (casella nel preventivo, avviso in alto, rimando dalla ricetta, pagina completa con "Come averla").
// false = la vede solo chi apre il sito con ?prova=formine (resta accesa su quel dispositivo; ?prova=no la spegne).
//         Tutti gli altri vedono la pagina /formine/ in versione di attesa e nient'altro.
// true  = la vedono tutti, e /formine/ va anche su Google. Si accende con l'ok di Simone: formina stampata, provata e controlli chiusi.
export const ATTIVA = true; // aperta a tutti da Simone il 1/1/2027
// Supplemento in euro: compare solo nel preventivo e nella pagina dedicata.
export const PREZZO = 2;
// Formine che si possono aggiungere adesso: solo quella del mese. A luglio anche agosto (Simone, 31/12/2026).
export const ORDINABILI = CORRENTE === 7 && completa(FORMINE[7]) ? [7, 8] : [CORRENTE];
export const formineOrdinabili = (u) => ORDINABILI.map((n) => {
  const f = FORMINE[n - 1];
  return { id: `2027-${String(n).padStart(2, '0')}`, n, mese: f.mese.toLowerCase(), nome: f.nome, prezzo: PREZZO, img: u(`/formine/formina-${f.id}.webp`) };
});
