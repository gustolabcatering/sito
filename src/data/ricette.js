// Ricette e novità dal listino.
// Ogni ricetta ha una pagina /ricette/<slug>/. Con `novita` compare anche in Home nella sezione "Novità dal listino":
//   novita: {}                          → sempre visibile
//   novita: { dal: '01-10', al: '03-10' } → visibile solo in quel periodo (mese-giorno)
// `prodotto` è il nome esatto nel preventivo: prezzo, allergeni e "Aggiungi" vengono da lì.
// Dati della ricetta presi dal doc di progetto "Grammature e ricette" (bacheca Trello RICETTE).
// Struttura pensata anche per il ricettario e il libro da stampare: stessi campi per tutte le ricette.

import catalogo from './catalogo.json';

export const RICETTE = [
  {
    slug: 'biscotti-di-pasta-frolla',
    formina: { fase: 3, dopo: 2 }, // riquadro con la formina del mese dopo il taglio, e invito in fondo (src/data/formine.js)
    prodotto: 'Biscotti',
    titolo: 'Biscotti di pasta frolla',
    sottotitolo: 'Burro, farina, zucchero e uova: la frolla di casa, da stendere e tagliare nella forma che preferisci.',
    // Niente `novita`: i biscotti sono già nel listino.
    cucina: 'Italiana',
    paroleChiave: ['biscotti di pasta frolla', 'pasta frolla', 'biscotti fatti in casa', 'dolci da buffet'],
    pubblicata: '2026-12-30',
    videoDal: '2026-12-30T10:30:00+01:00',
    foto: [
      { file: 'biscotti-frolla-cioccolato.webp', t: 'Con il cioccolato', alt: 'Biscotti di pasta frolla a cuore, stella e campana, intinti nel cioccolato fondente o decorati a righe' },
      { file: 'biscotti-frolla-confettura.webp', t: 'Con la confettura', alt: 'Biscotti di pasta frolla a stella farciti con confettura rossa e biscotti al cacao glassati di bianco' },
      { file: 'biscotti-frolla-1.webp', t: 'Le nostre forme', alt: 'Biscotti di pasta frolla chiara e al cacao in forme diverse, alcuni farciti e spolverati di zucchero a velo' },
      { file: 'chi-treccine.webp', t: 'Al lavoro', alt: 'Mani che intrecciano cordoncini di frolla chiara e al cacao su un piano infarinato' },
    ],
    // Fonti (30/12/2026): Artusi n. 589 su Liber Liber, Scappi "Opera" 1570. L'origine a Venezia è tradizione, non documentata: lasciare "si racconta".
    storia: [
      'La pasta frolla non ha un inventore né una data di nascita. Si racconta che un impasto simile girasse a Venezia già dopo l\'anno Mille, quando dall\'Oriente cominciò ad arrivare lo zucchero, allora raro e prezioso.',
      'Nel 1570 Bartolomeo Scappi, cuoco dei papi a Roma, riempì di crostate il suo grande libro di cucina. Tre secoli dopo Pellegrino Artusi portò la frolla nelle case, con tre ricette diverse. Una è quasi la nostra: 250 g di farina, 125 g di burro, poco meno zucchero e un tuorlo in più.',
      'Già Artusi suggeriva di prepararla il giorno prima: la frolla non ama la fretta. Anche la nostra riposa in frigo, almeno due ore, sia per i biscotti sia per le crostate. L\'impasto è lo stesso, cambia la forma.',
    ],
    dosi: 'Circa 25 biscotti', // mezza dose (Simone 29/12): impasto crudo circa 550 g, 1 kg cotto ≈ 50 pezzi. Confermato da Simone 30/12
    pezziPerKg: 50, // Simone 21/12
    prontoIn: '3 ore e 30 minuti', // 2 ore in frigo + 30-45 minuti fuori + 20 di forno + lavorazione. Confermato da Simone 29/12
    facilita: 'Media',
    stagione: 'Tutte le stagioni',
    forno: 'Ventilato a 170\u00a0°C',
    tempo: '20 minuti',
    ingredienti: [
      { gruppo: 'Pasta frolla', voci: ['250 g di farina', '125 g di burro morbido', '125 g di zucchero', '1 uovo', 'Scorza di limone o vaniglia'] },
    ],
    // Dosi, riposo, spessore e cottura di Simone (28/12/2026). Procedimento di Simone (29/12/2026).
    procedimento: [
      { video: 'biscotti-di-pasta-frolla-1', durataVideo: 20, brevi: ['Lavora burro, zucchero e aroma', 'Aggiungi l\'uovo', 'Unisci la farina'], fase: 'L\'impasto', usa: 'Pasta frolla', passi: [
        'Lavora il burro morbido con lo zucchero e la scorza di limone o la vaniglia, finché è tutto ben amalgamato.',
        'Aggiungi l\'uovo e mescola bene.',
        'Solo adesso unisci la farina tutta insieme e impasta fino a ottenere un panetto liscio.',
      ] },
      { video: 'biscotti-di-pasta-frolla-2', durataVideo: 15, brevi: ['Avvolgi nella pellicola', 'Lascia riposare in frigo', 'Tira fuori la frolla'], fase: 'Il riposo', passi: [
        'Schiaccia un po\' il panetto e avvolgilo nella pellicola.',
        'Lascialo riposare in frigo per almeno 2 ore. Se vuoi prepararlo in anticipo, si conserva in frigo un paio di giorni.',
        'Tiralo fuori 30-45 minuti prima di iniziare a lavorarlo.',
      ] },
      { video: 'biscotti-di-pasta-frolla-3-v2', durataVideo: 23, brevi: ['Stendi la frolla', 'Taglia i biscotti', 'Disponi in teglia'], fase: 'Stendi e taglia', passi: [
        'Stendi la frolla con il mattarello, a uno spessore di 5-6\u00a0mm al massimo.',
        'Taglia i biscotti con le formine. Rimpasta i ritagli e stendili di nuovo.',
        'Disponili su una teglia con carta forno, un po\' distanziati.',
      ] },
      { video: 'biscotti-di-pasta-frolla-4-v2', durataVideo: 20, brevi: ['Cuoci in forno', 'Lascia raffreddare'], fase: 'Cottura', passi: [
        'Cuoci in forno ventilato già caldo a 170\u00a0°C per 20 minuti. Se i biscotti sono piccoli, controllali qualche minuto prima.',
        'Lasciali raffreddare sulla teglia: appena sfornati sono fragili.',
      ] },
    ],
    noteAllergeni: 'Se li decori con il cioccolato, controlla l\'etichetta: può contenere soia.',
    conservazione: '3-4 giorni in una scatola di latta ben chiusa. Meglio non congelarli: perdono fragranza',
    recensioni: [],
  },
  {
    slug: 'brookies',
    prodotto: 'Brookies',
    titolo: 'Brookies',
    sottotitolo: 'Metà brownie, metà cookie: due classici del cioccolato in un solo quadrotto.',
    novita: {},
    // Solo per Google (dati strutturati): cucina, parole chiave, data di pubblicazione, data dei video.
    cucina: 'Americana',
    paroleChiave: ['brookies', 'brownie e cookie', 'dolci al cioccolato', 'dolci da buffet'],
    pubblicata: '2026-12-21',
    videoDal: '2026-12-27T08:16:08+01:00', // da aggiornare quando si sostituiscono i video
    foto: [
      { file: 'brookies-1.webp', t: 'Il taglio', alt: 'Quadrotti di brookies impilati: base scura di brownie e copertura dorata di cookie con gocce di cioccolato' },
      { file: 'brookies-2.webp', t: 'Appena tagliati', alt: 'Brookies tagliati a quadrotti su un tagliere di legno, con gocce di cioccolato intorno' },
      { file: 'brookies-3.webp', t: 'Pronti per la festa', alt: 'Brookies visti dall\'alto su un tagliere di legno appoggiato su un tovagliolo di lino' },
      { file: 'brookies-4.webp', t: 'Pronti da portare via', alt: 'Brookies nella scatola bianca per alimenti, avvolti nella pellicola sopra la carta da forno' },
    ],
    // Fonti (30/12/2026): vedi "Storie vere delle ricette" nel progetto. Palmer House è tradizione, Wakefield 1938 è documentata, l'inventore del brookie è discusso.
    storia: [
      'Il brookie ha due genitori famosi. Il primo è il brownie. Si racconta che nel 1893, per la grande Esposizione di Chicago, Bertha Palmer chiese ai pasticceri del suo albergo un dolce nuovo per i cestini del pranzo: più piccolo di una torta e comodo da mangiare con le mani.',
      'Il secondo è il cookie. Nel 1938 Ruth Wakefield, che gestiva un ristorante nel Massachusetts, pubblicò la ricetta dei suoi biscotti con pezzetti di cioccolato. Si dice che siano nati per sbaglio, ma lei raccontò di averli cercati apposta.',
      'Chi li abbia messi insieme per primo non si sa con certezza: il brookie è un dolce giovane, diventato popolare negli Stati Uniti in questo secolo. Noi lo prepariamo come una torta in teglia, con il brownie sotto e il cookie sopra, poi lo tagliamo a quadrotti. Così nessuno deve scegliere.',
    ],
    dosi: 'Circa 30 porzioni', // teglia 22×32, circa 1,4 kg, Simone 23/12
    personePerKg: 20, // 30 quadrotti da circa 1,4 kg (arrotondato), Simone 23/12
    prontoIn: '1 ora e 5 minuti',
    facilita: 'Media',
    stagione: 'Tutte le stagioni',
    forno: 'Ventilato a 170\u00a0°C',
    tempo: '40 minuti',
    ingredienti: [
      { gruppo: 'Copertura cookie', voci: ['155 g di burro morbido', '140 g di zucchero di canna', '110 g di zucchero semolato', '1 uovo', '1 cucchiaino di estratto di vaniglia', '250 g di farina', '½ cucchiaino di lievito per dolci', '225 g di gocce di cioccolato'] },
      { gruppo: 'Base brownie', voci: ['170 g di cioccolato fondente', '210 g di burro', '3 uova', '130 g di zucchero semolato', '130 g di zucchero di canna', '1 cucchiaino di estratto di vaniglia', '155 g di farina', '70 g di cacao amaro', '150 g di gocce di cioccolato'] },
      { gruppo: 'In superficie', voci: ['85 g di gocce di cioccolato fondente'] },
    ],
    // Procedimento a fasi (adattato alla teglia 22×32 di GustoLab). Ogni fase: titolo e passaggi.
    // `usa`: gruppo di ingredienti della fase (richiamato su mobile). `video`: nome del file in public/video/ricette/ senza
    // estensione (servono .mp4 16:9 senza audio e .webp come copertina); senza `video` la fase mostra solo il testo.
    // `brevi`: titolo breve di ogni passaggio, nello stesso ordine, e `durataVideo` in secondi: li legge Google.
    procedimento: [
      { video: 'brookies-1-v3', durataVideo: 23, brevi: ['Lavora burro e zuccheri', 'Aggiungi uovo e vaniglia', 'Unisci farina, lievito e gocce'], fase: 'L\'impasto cookie', usa: 'Copertura cookie', passi: [
        'Lavora con una spatola il burro morbido con lo zucchero di canna e quello semolato, finché il composto è liscio.',
        'Aggiungi l\'uovo e la vaniglia e mescola bene.',
        'Unisci farina e lievito fino ad avere un impasto compatto, poi incorpora le gocce di cioccolato. Tienilo da parte.',
      ] },
      { video: 'brookies-2-v3', durataVideo: 23, brevi: ['Sciogli cioccolato e burro', 'Sbatti le uova con gli zuccheri', 'Unisci farina, cacao e gocce'], fase: 'La base brownie', usa: 'Base brownie', passi: [
        'Sciogli il cioccolato fondente a bagnomaria; quando inizia a fondere aggiungi il burro a pezzetti e mescola finché è tutto liscio.',
        'In un\'altra ciotola sbatti con la frusta le uova con i due zuccheri e la vaniglia, poi versa il cioccolato fuso.',
        'Setaccia farina e cacao nella ciotola, mescola fino a un impasto omogeneo e aggiungi le gocce di cioccolato.',
      ] },
      { video: 'brookies-3-v3', durataVideo: 23, brevi: ['Versa il brownie in teglia', 'Distribuisci l\'impasto cookie', 'Cospargi con le gocce'], fase: 'In teglia', usa: 'In superficie', passi: [
        'Fodera la teglia 22×32 con carta forno, versa il brownie e livellalo.',
        'Distribuisci sopra l\'impasto cookie a piccoli pezzi, senza preoccuparti di coprire tutto in modo regolare.',
        'Cospargi la superficie con 85\u00a0g di gocce di cioccolato fondente.',
      ] },
      { video: 'brookies-4-v4', durataVideo: 19, brevi: ['Cuoci in forno', 'Lascia raffreddare', 'Taglia a quadrotti'], fase: 'Cottura e taglio', passi: [
        'Cuoci in forno ventilato già caldo a 170\u00a0°C per 40 minuti.',
        'Lascia raffreddare del tutto nella teglia prima di tagliare: così i quadrotti restano compatti.',
        'Taglia a quadrotti.',
      ] },
    ],
    noteAllergeni: 'Il cioccolato può contenere soia: verifichiamo sempre le etichette.',
    conservazione: 'Fino a 5 giorni in un contenitore chiuso',
    congelabile: true,
    // Recensioni vere dei clienti (anche da WhatsApp), solo nome di battesimo e con il loro permesso.
    // Finché la lista è vuota la sezione non compare.
    recensioni: [],
  },
];

export const ricetta = (slug) => RICETTE.find((r) => r.slug === slug);

/** Categoria mostrata nel ricettario: il campo `categoria` della ricetta, se c'è, altrimenti quella del prodotto nel preventivo. */
export const categoriaRicetta = (r) => {
  const c = r.categoria ?? catalogo.cat.find((x) => x.groups.some((g) => g.items.some((i) => i.n === r.prodotto)))?.c;
  return { Dolce: 'Dolci' }[c] ?? c ?? '';
};
