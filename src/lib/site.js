// Dati di contatto e funzioni comuni a tutto il sito.
import catalogo from '../data/catalogo.json';

export const CONTATTI = {
  telefono: '+39 338 286 3573',
  tel: 'tel:+393382863573',
  whatsapp: 'https://wa.me/393382863573',
  email: 'gustolabcatering@gmail.com',
  instagram: 'https://www.instagram.com/gustolab_catering',
  instagramNome: '@gustolab_catering',
  form: 'https://forms.gle/5XBZp2mbBDvximnRA',
  preventivo: u('/preventivo/'), // riepilogo e invio (dentro il sito)
  inizia: u('/specialita/#inizia'), // "Organizza il tuo evento": apre sempre il percorso con Gustino (Evento.astro)
  preventivoOnline: 'https://preventivi.gustolab.it',
  indirizzo: 'Via Capoterra 1, Guidonia',
  maps: 'https://maps.google.com/?cid=4542292457395254358',
  recensioni: 'https://maps.google.com/?cid=4542292457395254358',
  piva: '17629701008',
  haccp: 'C417-116554-964266',
};

export const RECENSIONI_GOOGLE = { media: '5,0', totale: 39 };

/** Percorso interno con la base del sito. */
export function u(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || path === '/') return base + '/';
  return base + (path.startsWith('/') ? path : '/' + path);
}

export function foto(slug) {
  return u(`/foto/${slug}.webp`);
}

export function img(nome) {
  return u(`/img/${nome}`);
}

const UNITA = { kg: 'al kg', pz: 'al pezzo', porz: 'a porzione' };

export function euro(n) {
  return n.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}

export function prezzo(p, u) {
  return `${euro(p)} ${UNITA[u] ?? ''}`.trim();
}

export function allergeni(list) {
  if (!list || !list.length) return 'Senza allergeni principali';
  return list.map((a, i) => (i === 0 ? a[0].toUpperCase() + a.slice(1) : a)).join(', ');
}

/** Google Analytics (proprietà già usata dal vecchio sito Google Sites). Si carica solo con il consenso. */
export const GA_ID = 'G-5R994JNE5Q';

// ---- Catalogo -------------------------------------------------------------

const ALL_B = ['glutine', 'latte', 'uova'];
const GOURMET_VEG = ['Mediterraneo', 'Bosco', 'Nobile', 'Vesuvio'];
const ALL_G = [...ALL_B, 'sesamo']; // tutti i gourmet hanno il sesamo
const EXTRA_AL = { Genovese: ['frutta a guscio'], Nobile: ['frutta a guscio'], Regina: ['frutta a guscio (può essere nella mortadella)'] };

export const BOTTONCINI = [
  {
    t: 'Bottoncini classici e gourmet',
    items: [
      {
        n: 'Bottoncini classici', p: 1, u: 'pz', step: 1, all: [...ALL_B, 'frutta a guscio (può essere nella mortadella)'], foto: 'classico',
        desc: 'Possono essere farciti con mortadella, salame o prosciutto cotto. Indica la farcitura nelle note.',
      },
      ...catalogo.gourmet.gusti.map(([g, ing]) => ({
      gusto: g, ingredienti: ing.replace(/\.$/, '').split(', '),
      n: `Bottoncini gourmet ${g}`, p: catalogo.gourmet.prezzo, u: 'pz', step: 1,
      all: [...ALL_G, ...(EXTRA_AL[g] ?? [])], foto: g.toLowerCase(),
      desc: `${ing.replace(/\.$/, '')}. ${catalogo.gourmet.pane}`, veg: GOURMET_VEG.includes(g),
    })),
    ],
  },
];

const byName = Object.fromEntries(catalogo.cat.map((c) => [c.c, c]));

// Finger food: categoria solo del sito, fatta con prodotti che stanno anche nella loro categoria del preventivo
// (prezzi, foto e carrello restano quelli). Un nome che non esiste più nel preventivo viene saltato.
const TUTTI = Object.fromEntries(catalogo.cat.flatMap((c) => c.groups.flatMap((g) => g.items)).map((i) => [i.n, i]));
const FINGER_FOOD = [
  { t: 'Bocconcini e tramezzini', nomi: ['Tramezzini mignon', 'Vol au vent mix', 'Spiedini salati', 'Crostini hummus e pomodorini confit', 'Crostini burro e salmone', 'Mini quiche', 'Cornetti salati'] },
  { t: 'Fritti', nomi: ['Mini panzerotti', 'Fiori di zucca (alici e mozzarella)', 'Olive ascolane', 'Nuggets di pollo', 'Mini burger vegetariani', 'Crocchette di patate', 'Mini supplì', 'Polpette provola e melanzane'] },
  { t: 'Dalla cucina', nomi: ['Frittatine di verdure', 'Involtini di bresaola', 'Involtini di zucchine'] },
].map((g) => ({ t: g.t, items: g.nomi.filter((n) => TUTTI[n]).map((n) => TUTTI[n]) })).filter((g) => g.items.length);

export const CATEGORIE = [
  {
    slug: 'salato', nome: 'Salato', cover: 'rustici-mix',
    titolo: 'Salato per buffet e aperitivi',
    breve: 'Bottoncini classici e gourmet, pizze, rustici, tramezzini, finger food e fritti.',
    intro: 'I nostri bottoncini, classici o gourmet in 10 gusti, e poi pizze al taglio, rustici di sfoglia, tramezzini, finger food e fritti, tutto preparato in casa. Si ordina al kg o al pezzo: nel preventivo online vedi subito il totale.',
    gruppi: [...BOTTONCINI, ...byName['Salato'].groups],
  },
  {
    slug: 'finger-food', nome: 'Finger food', cover: 'mini-suppli', incrociata: true,
    titolo: 'Finger food per buffet e aperitivi',
    breve: 'Bocconcini, fritti e frittatine: piccoli assaggi per aperitivi e feste.',
    intro: 'Piccoli assaggi salati preparati in casa: tramezzini mignon, vol au vent, mini quiche, fritti e frittatine. Gli stessi prodotti li trovi anche nella loro categoria, con lo stesso prezzo.',
    gruppi: FINGER_FOOD,
  },
  {
    slug: 'primi-piatti', nome: 'Primi piatti', cover: 'lasagna-al-ragu',
    titolo: 'Primi piatti in teglia',
    breve: 'Lasagne, cannelloni, timballi e paste fredde, in teglia o a porzione.',
    intro: 'Lasagne, cannelloni, timballi, crêpes e paste fredde preparati in casa, da servire caldi o freddi. Si ordinano al kg: nel preventivo online vedi subito il totale.',
    gruppi: byName['Primi piatti'].groups,
  },
  {
    slug: 'secondi-piatti', nome: 'Secondi piatti', cover: 'polpette-al-sugo',
    titolo: 'Secondi piatti pronti da servire',
    breve: 'Polpette, arrosti, involtini e saltimbocca, pronti da servire.',
    intro: 'Polpette, arrosti, involtini, saltimbocca e rollè preparati in casa, al kg o a porzione, da scaldare e servire.',
    gruppi: byName['Secondi piatti'].groups,
  },
  {
    slug: 'contorni', nome: 'Contorni', cover: 'patate-al-forno',
    titolo: 'Contorni di verdure e patate',
    breve: 'Patate al forno, verdure grigliate e pastellate, insalata russa.',
    intro: 'Patate al forno, verdure grigliate, ripassate o pastellate e insalata russa, per completare il buffet.',
    gruppi: byName['Contorni'].groups,
  },
  {
    slug: 'dolci', nome: 'Dolci', cover: 'crostata-di-frutta',
    titolo: 'Dolci fatti in casa',
    breve: 'Torte, crostate, monoporzioni e dolcetti per chiudere in bellezza.',
    intro: 'Torte, crostate, biscotti, monoporzioni e dolcetti preparati in casa per chiudere in bellezza ogni festa.',
    gruppi: byName['Dolce'].groups,
  },
];

export const FESTIVITA = byName['Per le festività'];

export function prodotti(cat) {
  return cat.gruppi.flatMap((g) => g.items);
}

export function prezzoMinimo(cat) {
  const i = prodotti(cat).reduce((a, b) => (b.p < a.p ? b : a));
  return `da ${prezzo(i.p, i.u)}`;
}

// ---- Allergeni per il filtro "Partiamo dal tuo evento" ----
// Allergeni possibili ma non ancora confermati da Simone: il filtro li considera presenti
// (il prodotto non viene proposto a chi li evita). Le etichette sulle schede restano quelle del listino.
// Esempio: { 'Muffin': ['soia'] }. Oggi non c'è niente in sospeso.
const DA_CONFERMARE = {};
const ORDINE_ALL = ['glutine', 'latte', 'uova', 'frutta a guscio', 'pesce', 'crostacei', 'sedano', 'soia', 'sesamo', 'senape', 'solfiti'];
/** Allergeni di un prodotto per il filtro ("pesce in alcuni gusti" vale come pesce). */
export function allFiltro(item) {
  return [...new Set([...(item.all ?? []).map((a) => {
    const x = ORDINE_ALL.find((o) => a === o || a.startsWith(o + ' in ') || a.startsWith(o + ' ('));
    if (!x) throw new Error(`Allergene "${a}" (${item.n}) sconosciuto: aggiungilo in ORDINE_ALL (site.js) e in SINONIMI (evento.ts)`);
    return x;
  }), ...(DA_CONFERMARE[item.n] ?? [])])];
}
// Scelte rapide: senza "frutta a guscio" (tolta da Simone il 23/12/2026). Chi la scrive nel campo "Altro"
// (anche come noci, nocciole…) filtra comunque i prodotti; le etichette sulle schede restano.
export const ALLERGENI = ORDINE_ALL.filter((a) => a !== 'frutta a guscio');

// Tipo di evento: "v" è la voce del passo "I tuoi dati" (EV in src.html del preventivo: devono restare uguali),
// "t" l'etichetta breve. "menu" = menu consigliati, "cat" = categorie messe per prime. Non nasconde mai nulla.
export const TIPI = [
  { v: 'Compleanno / festa', t: 'Compleanno o festa', menu: ['cl'], cat: ['salato', 'finger-food', 'dolci'] },
  { v: 'Aperitivo / buffet', t: 'Aperitivo o buffet', menu: ['ap', 'sa'], cat: ['finger-food', 'salato', 'dolci'] },
  { v: 'Pranzo o cena in famiglia', t: 'Pranzo o cena', menu: [], cat: ['primi-piatti', 'secondi-piatti', 'contorni', 'dolci'] },
  { v: 'Cerimonia (comunione, battesimo, laurea…)', t: 'Cerimonia', menu: ['cl'], cat: ['salato', 'finger-food', 'primi-piatti'] },
  { v: 'Evento aziendale', t: 'Evento aziendale', menu: ['sa'], cat: ['finger-food', 'salato', 'dolci'] },
  { v: 'Altro', t: 'Altro', menu: [], cat: [] },
];

export const MENU = catalogo.menu;

/** Avviso per chi sceglie tanti gusti con pochi pezzi (solo bottoncini gourmet, scelta di Simone) */
export const NOTA_PEZZI = catalogo.gourmet.notaPezzi;

/** Tipi di pane dei bottoncini gourmet: chiave, nome, "pane …" */
export const PANI = catalogo.gourmet.pani.map(([k, t, d]) => ({ k, t, d }));
export const PANI_TRAMEZZINI = (catalogo.tramezzini.pani ?? []).map(([k, t, d]) => ({ k, t, d }));

// ---- Carrello unico (stesso formato del preventivo) -----------------------
// Il preventivo salva il carrello in localStorage "gl-prev" con i prodotti indicati per posizione
// nel suo catalogo. Qui si ricostruisce lo stesso ordine: per ogni categoria del catalogo, nel
// Salato prima i bottoncini (classici e poi gourmet), poi i gruppi. Se il preventivo cambia
// l'ordine, va aggiornato anche qui (scripts/sync-dati.mjs lo controlla a ogni pubblicazione).
export const CARRELLO = (() => {
  const p = [];
  for (const c of catalogo.cat) {
    if (c.c === 'Salato') {
      p.push({ n: 'Bottoncini classici', p: 1, u: 'pz', step: 1 });
      for (const [g] of catalogo.gourmet.gusti) p.push({ n: `Bottoncini gourmet ${g}`, p: catalogo.gourmet.prezzo, u: 'pz', step: 1 });
    }
    for (const g of c.groups) for (const i of g.items) if (!i.comp) p.push({ n: i.n, p: i.p, u: i.u, step: i.step ?? 1, nota: i.nota || '' });
  }
  const m = catalogo.menu.flatMap((g) => g.menu.map((x) => ({
    id: x.id, n: x.lungo ? x.lungo : g.menu.length > 1 ? `${g.gruppo} ${x.nome}` : g.gruppo, p: x.prezzo, tipo: x.tipo,
  })));
  // Tramezzini a scelta: prodotti singoli (chiavi "p"+id, come nel preventivo) su cui si scelgono i gusti; nei menu no
  const tr = catalogo.tramezzini;
  const conGusti = tr ? p.flatMap((x, id) => (/^tramezzini/i.test(x.n) ? [`p${id}`] : [])) : [];
  // Bottoncini gourmet con il pane scelto: id = 1000 + posizione del gusto × 10 + posizione del pane (uguale in src.html del preventivo)
  const varianti = [], pani = {};
  catalogo.gourmet.gusti.forEach(([g], a) => {
    const base = p.findIndex((x) => x.n === `Bottoncini gourmet ${g}`);
    pani[g] = {};
    PANI.forEach((q, b) => {
      const id = 1000 + a * 10 + b;
      varianti.push({ id, n: `Bottoncini gourmet ${g}, pane ${q.d}`, p: catalogo.gourmet.prezzo, ord: base + (b + 1) / 10 });
      pani[g][q.k] = id;
    });
  });
  // Tramezzini e mignon: ogni gusto con il suo pane è un prodotto a sé, come i gourmet.
  // id = 2000 + formato × 100 + gusto × 10 + pane (uguale in src.html del preventivo); gusto 9 = assortimento misto
  const paniTramezzini = {};
  ['Tramezzini', 'Tramezzini mignon'].forEach((n, a) => {
    const base = p.findIndex((x) => x.n === n);
    if (base < 0) return;
    paniTramezzini[n] = {};
    const voci = [...tr.gusti.map((g, t) => [t, g.n, `${n} ${g.n[0].toLowerCase()}${g.n.slice(1)}`]), [9, 'misto', `${n}, assortimento misto`]];
    voci.forEach(([t, chiave, nome]) => {
      paniTramezzini[n][chiave] = {};
      PANI_TRAMEZZINI.forEach((q, b) => {
        const id = 2000 + a * 100 + t * 10 + b;
        varianti.push({ id, n: `${nome}, pane ${q.d}`, p: p[base].p, ord: base + (t * 10 + b + 1) / 1000 });
        paniTramezzini[n][chiave][q.k] = id;
      });
    });
  });
  // Varianti di un prodotto (campo "var" del preventivo, es. tiramisù al caffè o all'orzo): la prima è il prodotto stesso, le altre righe a sé con id fisso da 4000 (uguale in src.html)
  for (const i of catalogo.cat.flatMap((c) => c.groups.flatMap((g) => g.items))) {
    const base = i.var ? p.findIndex((x) => x.n === i.n) : -1;
    i.var?.voci.forEach((v, b) => varianti.push({ id: v.id, n: `${i.n} ${v.n}`, p: i.p, ord: base + (b + 1) / 10, u: i.u, step: i.step ?? 1, nota: i.nota || '' }));
  }
  // Panettone gastronomico: ogni combinazione è un prodotto a sé, fuori dalla numerazione degli altri.
  // id = 3000 + gusto in alto × 100 + al centro × 10 + in basso (uguale in src.html del preventivo). Le combinazioni le crea Carrello.astro.
  const item = catalogo.cat.flatMap((c) => c.groups.flatMap((g) => g.items)).find((i) => i.comp);
  const tutti = catalogo.cat.flatMap((c) => c.groups.flatMap((g) => g.items)), dopo = tutti.slice(tutti.indexOf(item) + 1).find((x) => !x.comp); // sta prima del prodotto che lo segue nel listino, come in src.html del preventivo
  const panOrd = p.findIndex((x) => x.n === dopo.n) - 0.5;
  return { p: p.map((x, id) => ({ id, ...x })), m, pan: { ...catalogo.panettone, item, ord: panOrd, id: 3000 + catalogo.panettone.classico.reduce((a, x) => a * 10 + x, 0) }, conGusti, tramezzini: tr ?? null, varianti, pani, paniTramezzini };
})();
const ID_PER_NOME = { ...Object.fromEntries(CARRELLO.p.map((x) => [x.n, x.id])), [CARRELLO.pan.item.n]: CARRELLO.pan.id };
/** Posizione del prodotto nel carrello del preventivo, dal nome (o chiave per i bottoncini). */
export function idCarrello(nome) {
  if (!(nome in ID_PER_NOME)) throw new Error(`Carrello: prodotto "${nome}" non trovato`);
  return ID_PER_NOME[nome];
}

/** Scelta della variante sulla scheda (es. tiramisù: caffè o orzo), con i nomi scritti: la foto è la stessa (Simone, 2/1/2027) */
const COLORE_VARIANTE = { Caffè: '#4a2a1a', Orzo: '#b07a3e' };
export function variantiDi(item) {
  if (!item.var) return undefined;
  const k = (t) => t.normalize('NFD').replace(/[^a-zA-Z]/g, '').toLowerCase();
  const voci = [{ t: item.var.base, id: idCarrello(item.n), desc: item.desc }, ...item.var.voci].map((v) => ({ ...v, k: k(v.t) }));
  return { n: item.n, slug: k(item.n), pane: voci[0].k, voci, pani: voci.map((v) => ({ k: v.k, t: v.t, d: v.t })), ids: Object.fromEntries(voci.map((v) => [v.k, v.id])), colori: Object.fromEntries(voci.map((v) => [v.k, COLORE_VARIANTE[v.t] ?? '#b88a58'])) };
}

/** Scelta di Simone (24/12/2026): niente piatti senza glutine ("gluten free" non si scrive sul sito), quindi niente ordini per celiaci e "glutine" non è tra le scelte. Da dire subito, non a fine richiesta. */
export const NO_CELIACHIA = 'Le nostre preparazioni non sono adatte in caso di celiachia.';
