// Assistente guidato del sito (pulsante in basso a destra / barra mobile).
// Niente intelligenza artificiale: risposte già scritte, prezzi e menu presi dal catalogo del preventivo.
// Ogni argomento: t = etichetta del pulsante, k = parole chiave per le domande scritte,
// r = risposta (HTML semplice), a = azioni [testo, link].
// Si possono aggiungere argomenti o cambiare i testi qui; le parole chiave vanno in minuscolo, senza accenti.
import { u, euro, MENU, CONTATTI, CATEGORIE } from '../lib/site.js';
import { MENU_FESTE } from './menu-extra.js';

const g = (nome) => MENU.find((x) => x.gruppo === nome);
const buffet = g('Menu Buffet Classico');
const apericena = g('Menu Apericena');
const minBuffet = Math.min(...buffet.menu.map((m) => m.prezzo));
const prezzoApericena = Math.min(...apericena.menu.map((m) => m.prezzo));

export const BENVENUTO = 'Ciao, sono Gustino! Scegli un argomento qui sotto oppure scrivimi una domanda.';
export const NON_CAPITO = 'Su questo non ho una risposta pronta, ma ti rispondiamo noi volentieri. Scrivici su WhatsApp: la tua domanda è già nel messaggio.';

export const ARGOMENTI = [
  // guida: true = apre il percorso "Organizza il tuo evento" (Evento.astro), lo stesso di Home e pagina del preventivo
  { id: 'guidato', t: 'Organizza il tuo evento', guida: true, k: ['calcola', 'calcolare', 'organizza', 'organizzare', 'fare un preventivo', 'vorrei un preventivo', 'preventivo per'], r: '', a: [] },
  {
    id: 'menu', t: 'Menu buffet',
    k: ['menu', 'buffet', 'pacchetto', 'pacchetti', 'small', 'medium', 'large', 'apericena', 'aperitivo', 'formato', 'persone'],
    r: `Abbiamo menu già composti a prezzo speciale: <strong>Buffet Classico</strong> e <strong>Buffet Salato</strong> per 20, 30 o 40 persone, da ${euro(minBuffet)} il pacchetto, e l’<strong>Apericena</strong> a ${euro(prezzoApericena)} a persona, per almeno 10 persone.`,
    a: [['Vedi i menu buffet', u('/menu-buffet/')]],
  },
  {
    id: 'specialita', t: 'Specialità e prezzi',
    k: ['specialita', 'prodotti', 'prezzo', 'prezzi', 'costo', 'costa', 'quanto', 'listino', 'salato', 'dolci', 'primi', 'secondi', 'contorni', 'bottoncini', 'pizzette', 'rustici', 'lasagna', 'torta'],
    r: `Prepariamo in casa ${CATEGORIE.map((c) => c.nome.toLowerCase()).join(', ')}. I prezzi sono al kg, al pezzo o a porzione, IVA inclusa. Nelle specialità aggiungi i prodotti al preventivo e vedi subito il totale.`,
    a: [['Scopri le specialità', u('/specialita/')], ['Listino prezzi', u('/listino-prezzi/')]],
  },
  {
    id: 'preventivo', t: 'Come ordinare',
    k: ['ordinare', 'ordina', 'si ordina', 'ordine', 'preventivo', 'prenotare', 'prenotazione', 'come funziona', 'richiesta', 'carrello'],
    r: 'Scegli i prodotti o un menu buffet e aggiungili al preventivo: vedi subito il totale. Poi inserisci i dati dell’evento e ci invii la richiesta su WhatsApp o via email. Ti confermiamo noi tutti i dettagli.',
    a: [['Organizza il tuo evento', CONTATTI.inizia]],
  },
  {
    id: 'anticipo', t: 'Quanto prima ordinare',
    k: ['anticipo', 'preavviso', 'giorni', 'prima', 'quando', 'tempo', 'domani', 'urgente', 'last minute'],
    r: 'Ti chiediamo di ordinare <strong>almeno 3 giorni prima</strong> dell’evento, così prepariamo tutto fresco. Per richieste più urgenti scrivici: se possiamo, ci organizziamo.',
    a: [['Scrivici su WhatsApp', CONTATTI.whatsapp]],
  },
  {
    id: 'consegna', t: 'Consegna e ritiro',
    k: ['consegna', 'la consegna', 'consegnate', 'domicilio', 'ritiro', 'ritirare', 'portate', 'spedizione', 'km', 'zona', 'zone', 'guidonia', 'roma', 'villanova', 'villalba', 'setteville', 'montecelio', 'settecamini', 'tecnopolo', 'dove'],
    r: `Puoi ritirare in sede, in ${CONTATTI.indirizzo}, su appuntamento. Oppure consegniamo a domicilio per ordini da <strong>50 €</strong>: <strong>gratis entro 5 km</strong>, oltre la consegna si concorda.`,
    a: [['Le zone che serviamo', u('/catering-guidonia-montecelio/')], ['Settecamini e Tecnopolo', u('/catering-settecamini-tecnopolo/')], ['Servizi', u('/servizi/')]],
  },
  {
    // solo per chi lo scrive: nessun pulsante tra gli argomenti (nascosto)
    id: 'celiachia', t: 'Celiachia', nascosto: true, peso: 10, // passa davanti a "ordinare", "menu"…
    k: ['glutin', 'gluten', 'celiac', 'celiachi', 'senza glutine', 'gluten free'],
    r: 'Le nostre preparazioni non sono adatte in caso di celiachia. Per altre intolleranze, per esempio al lattosio, prepariamo un <strong>menu ad hoc</strong>: indicale nella richiesta e lo definiamo insieme.',
    a: [],
  },
  {
    id: 'allergeni', t: 'Allergeni e intolleranze', peso: 2,
    k: ['allergeni', 'allergia', 'allergie', 'intolleranza', 'intolleranze', 'lattosio', 'latte', 'uova', 'frutta a guscio', 'noci', 'vegetariano', 'vegetariani', 'vegano', 'vegani'],
    r: 'Ogni prodotto riporta gli allergeni principali e nelle specialità trovi il filtro <strong>Vegetariano</strong>. Per chi ha intolleranze, anche al lattosio, prepariamo un <strong>menu ad hoc</strong>: indicale nella richiesta e lo definiamo insieme. Potrebbe essere applicato un piccolo sovrapprezzo. Le nostre preparazioni non sono adatte in caso di celiachia.',
    a: [['Scopri le specialità', u('/specialita/')], ['Chiedici su WhatsApp', CONTATTI.whatsapp]],
  },
  {
    id: 'pagamenti', t: 'Pagamenti',
    k: ['pagamento', 'pagamenti', 'pagare', 'carta', 'carte', 'pos', 'bonifico', 'contanti', 'contante'],
    r: 'Puoi pagare in <strong>contanti</strong>, con <strong>bonifico</strong> o con <strong>carta</strong> (abbiamo il POS).',
    a: [],
  },
  {
    id: 'eventi', t: 'Per quali eventi',
    k: ['evento', 'eventi', 'compleanno', 'festa', 'feste', 'aziendale', 'azienda', 'ufficio', 'laurea', 'battesimo', 'comunione', 'cresima', 'anniversario', 'inaugurazione'],
    r: 'Prepariamo buffet per compleanni, feste in casa, anniversari, lauree, battesimi, comunioni e cresime, ma anche per pranzi di lavoro, aperitivi e inaugurazioni aziendali.',
    a: [['Idee per un compleanno', u('/catering-compleanni-guidonia/')], ['Servizi', u('/servizi/')], ['Descrivi la tua richiesta', CONTATTI.form]],
  },
  ...(MENU_FESTE.attivo ? [{
    id: 'capodanno', t: MENU_FESTE.nome, dal: MENU_FESTE.dal, al: MENU_FESTE.al,
    k: ['capodanno', 'fine anno', 'cenone', '31 dicembre', 'san silvestro', 'cotechino', 'lenticchie', 'orata', 'scaloppine'],
    r: `Il <strong>${MENU_FESTE.nome}</strong> costa ${euro(MENU_FESTE.prezzo)} a persona: antipasti, primo, secondi e contorni, pane incluso. Tra i secondi ci sono le scaloppine funghi e formaggio oppure, nel <strong>menu di pesce</strong>, l'orata al cartoccio. Si può ordinare fino al 28 dicembre.`,
    a: [['Vedi il menu', u('/menu-buffet/capodanno/')]],
  }] : []),
  {
    id: 'contatti', t: 'Parla con noi',
    k: ['contatto', 'contatti', 'telefono', 'chiamare', 'numero', 'email', 'mail', 'whatsapp', 'parlare', 'operatore', 'persona'],
    r: `Ci trovi su WhatsApp e al telefono al <strong>${CONTATTI.telefono}</strong>, oppure via email a ${CONTATTI.email}. Ti rispondiamo il prima possibile.`,
    a: [['WhatsApp', CONTATTI.whatsapp], ['Chiamaci', CONTATTI.tel], ['Email', `mailto:${CONTATTI.email}`]],
  },
];
