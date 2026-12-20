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

// Menu delle feste: mostrato solo se attivo. Va spento a fine periodo.
export const MENU_FESTE = {
  attivo: false, // tolto dal preventivo l'8 dicembre: riattivare solo su indicazione di Simone
  nome: 'Menu di Capodanno',
  prezzo: 35,
  testo: 'Antipasti, primo, secondi e contorni per festeggiare a casa, senza pensieri.',
  voci: [
    'Bottoncini gourmet Nobile (gorgonzola, miele, pere e noci)', 'Vol-au-vent misti', 'Crostini hummus e pomodorino confit',
    'Polpetta provola e melanzane', 'Lasagna al salmone e zucchine', 'Scaloppine funghi e formaggio', 'Lenticchie e cotechino',
    'Patate arrosto', 'Crudité di verdure miste', 'Pane casereccio incluso',
  ],
};
