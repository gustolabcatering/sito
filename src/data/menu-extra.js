// Testi e allergeni dei menu buffet (i prezzi e le voci vengono da catalogo.json, come nel preventivo).
export const INTRO_GRUPPI = {
  'Menu Buffet Classico': { id: 'classico', testo: 'Salato e dolce insieme: il buffet più richiesto per compleanni e feste in casa. Tre formati, a prezzo fisso.', allergeni: 'glutine, latte, uova' },
  'Menu Buffet Salato': { id: 'salato', testo: 'Solo salato, con plumcake e torta rustica al posto dei dolci. Ideale per aperitivi ed eventi di lavoro.', allergeni: 'glutine, latte, uova' },
  'Menu Apericena': { id: 'apericena', testo: 'Un aperitivo rinforzato, in versione estiva o invernale. Prezzo a persona, per almeno 10 persone.', allergeni: null },
};

export const ALLERGENI_MENU = {
  'ap-su': 'glutine, latte, uova, sesamo',
  'ap-wi': 'glutine, latte, uova, sedano',
};

// Menu delle feste. Si mostra e si nasconde da solo in base alla data (mese-giorno, nel browser):
// dal 1° dicembre al 28 dicembre, cioè fino a 3 giorni prima di Capodanno (preavviso minimo).
// Per un altro anno basta lasciarlo così; per toglierlo del tutto: attivo: false.
export const MENU_FESTE = {
  attivo: true,
  id: 'cd', // id nel preventivo: così si aggiunge al carrello
  dal: '12-01',
  al: '12-28',
  allergeni: null, // da avere da Simone: finché è null il sito invita a chiederli
  nome: 'Menu di Capodanno',
  prezzo: 35,
  testo: 'Antipasti, primo, secondi e contorni per festeggiare a casa, senza pensieri.',
  voci: [
    'Bottoncini gourmet Nobile (gorgonzola, miele, pere e noci)', 'Vol-au-vent misti', 'Crostini hummus e pomodorino confit',
    'Polpetta provola e melanzane', 'Lasagna al salmone e zucchine', 'Scaloppine funghi e formaggio', 'Lenticchie e cotechino',
    'Patate arrosto', 'Crudité di verdure miste', 'Pane casereccio incluso',
  ],
};
