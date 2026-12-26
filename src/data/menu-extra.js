// Testi e allergeni dei menu buffet (i prezzi e le voci vengono da catalogo.json, come nel preventivo).
export const INTRO_GRUPPI = {
  'Menu Buffet Classico': { id: 'classico', slug: 'buffet-classico', titolo: 'Buffet Classico salato e dolce', descrizione: 'Menu Buffet Classico GustoLab: salato e dolce fatti in casa per 20, 30 o 40 persone, a prezzo fisso. Rustici, pizzette, bottoncini, tramezzini e dolci.', testo: 'Salato e dolce insieme: il buffet più richiesto per compleanni e feste in casa. Tre formati, a prezzo fisso.', allergeni: 'glutine, latte, uova; pesce in alcuni tramezzini (se preferisci evitarlo, scrivilo nelle note). Frutta a guscio: può essere nella mortadella.' },
  'Menu Buffet Salato': { id: 'salato', slug: 'buffet-salato', titolo: 'Buffet Salato per aperitivi ed eventi', descrizione: 'Menu Buffet Salato GustoLab per 20, 30 o 40 persone, a prezzo fisso: rustici, pizzette, bottoncini, tramezzini, plumcake salato e torta rustica.', testo: 'Solo salato, con plumcake e torta rustica al posto dei dolci. Ideale per aperitivi ed eventi di lavoro.', allergeni: 'glutine, latte, uova; pesce in alcuni tramezzini (se preferisci evitarlo, scrivilo nelle note). Frutta a guscio: può essere nella mortadella.' },
  'Menu Apericena': { id: 'apericena', slug: 'apericena', titolo: 'Apericena Summer e Winter', descrizione: 'Apericena GustoLab a 15 € a persona, in versione estiva o invernale, per almeno 10 persone: un aperitivo rinforzato fatto in casa.', testo: 'Un aperitivo rinforzato, in versione estiva o invernale. Prezzo a persona, per almeno 10 persone.', allergeni: null },
};

export const ALLERGENI_MENU = {
  'ap-su': 'glutine, latte, uova, sesamo, senape, soia; frutta a guscio nei bottoncini Genovese e Nobile, può essere anche nella mortadella del Regina',
  'ap-wi': 'glutine, latte, uova, sesamo, sedano, soia; frutta a guscio nei bottoncini Genovese e Nobile, può essere anche nella mortadella del Regina',
};

// Gli stessi allergeni in elenco, per gli avvisi sui menu consigliati (chiave = inizio dell'id; ap-su e ap-wi interi).
// null = non ancora confermati: il sito invita a chiederli. Se cambi i testi qui sopra, aggiorna anche questi.
export const ALL_MENU_ELENCO = {
  cl: ['glutine', 'latte', 'uova', 'pesce', 'frutta a guscio'],
  sa: ['glutine', 'latte', 'uova', 'pesce', 'frutta a guscio'],
  'ap-su': ['glutine', 'latte', 'uova', 'sesamo', 'senape', 'soia', 'frutta a guscio'],
  'ap-wi': ['glutine', 'latte', 'uova', 'sesamo', 'sedano', 'soia', 'frutta a guscio'],
  cd: null,
};

// Menu delle feste. Si mostra e si nasconde da solo in base alla data (mese-giorno, nel browser):
// dal 1° dicembre al 28 dicembre, cioè fino a 3 giorni prima di Capodanno (preavviso minimo).
// Per un altro anno basta lasciarlo così; per toglierlo del tutto: attivo: false.
// Pagina dedicata del Menu di Capodanno: /menu-buffet/capodanno/ (resta online tutto l'anno per Google;
// fuori periodo dice che è disponibile solo a dicembre e non si può aggiungere)
export const MENU_FESTE_PAGINA = { slug: 'capodanno', titolo: 'Menu di Capodanno', descrizione: 'Menu di Capodanno GustoLab a 35 € a persona: antipasti, lasagna al salmone, scaloppine o, nel menu di pesce, orata al cartoccio, lenticchie e cotechino, contorni. Fatto in casa, ordini entro il 28 dicembre.' };

// illustrazione di ogni menu delle feste (quella generale, capodanno.svg, resta in Home e in testa alla pagina)
export const ILLU_FESTE = { cd: 'capodanno-scaloppine.svg', 'cd-pe': 'capodanno-pesce.svg' };

export const MENU_FESTE = {
  attivo: true,
  id: 'cd', // id nel preventivo: così si aggiunge al carrello
  dal: '12-01',
  al: '12-28',
  allergeni: null, // da avere da Simone: finché è null il sito invita a chiederli
  nome: 'Menu di Capodanno',
  prezzo: 35,
  testo: 'Antipasti, primo, secondi e contorni per festeggiare a casa, senza pensieri. Anche in versione di pesce, con l\'orata al cartoccio.',
  voci: [
    'Bottoncini gourmet Nobile (gorgonzola, miele, pere e noci)', 'Vol-au-vent misti', 'Crostini hummus e pomodorino confit',
    'Polpetta provola e melanzane', 'Lasagna al salmone e zucchine', 'Scaloppine funghi e formaggio', 'Lenticchie e cotechino',
    'Patate arrosto', 'Crudité di verdure miste', 'Pane casereccio incluso',
  ],
};
