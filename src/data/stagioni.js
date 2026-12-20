// "Menu del periodo" in Home: il riquadro cambia da solo in base alla data di oggi
// (la scelta avviene nel browser, quindi non serve ripubblicare il sito).
// Periodi: "dal"/"al" come mese-giorno (MM-GG). Pasqua e Carnevale si calcolano ogni anno.
// prodotti: nomi esatti del catalogo (Per le festività); menu: id dei menu in promozione.
// "Ordina nel preventivo" porta alla sezione giusta del preventivo (festività o scheda del menu).
// Per togliere un periodo basta cancellarlo; se oggi non rientra in nessun periodo il riquadro non compare.
export const STAGIONI = [
  {
    id: 'natale',
    dal: '12-01', al: '01-06',
    eyebrow: 'Per le feste di Natale',
    titolo: 'I dolci della tradizione natalizia',
    testo: 'Biscotti assortiti e pangiallo fatti in casa, da portare in tavola o da regalare.',
    prodotti: ['Biscotti natalizi', 'Pangiallo'],
  },
  {
    id: 'carnevale',
    dal: '01-07', al: 'martedi-grasso',
    eyebrow: 'È Carnevale',
    titolo: 'Frappe e castagnole',
    testo: 'I dolci fritti di Carnevale, appena fatti, per la festa in maschera o la merenda con gli amici.',
    prodotti: ['Frappe', 'Castagnole'],
  },
  {
    id: 'pasqua',
    dal: 'pasqua-21', al: 'pasqua',
    eyebrow: 'Verso Pasqua',
    titolo: 'La pastiera napoletana',
    testo: 'Il dolce della tradizione pasquale, con ricotta e grano, da ordinare per il pranzo di Pasqua.',
    prodotti: ['Pastiera napoletana'],
  },
  {
    id: 'estate',
    dal: '06-01', al: '09-15',
    eyebrow: "Per l'estate",
    titolo: 'Apericena Summer',
    testo: "Un aperitivo rinforzato e fresco per le serate all'aperto, a prezzo fisso a persona.",
    menu: 'ap-su',
  },
  {
    id: 'autunno',
    dal: '10-01', al: '11-30',
    eyebrow: "Per l'autunno",
    titolo: 'Apericena Winter',
    testo: 'Un aperitivo rinforzato con piatti caldi, per le serate in casa con gli amici.',
    menu: 'ap-wi',
  },
];
