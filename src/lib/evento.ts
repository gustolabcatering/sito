// "Partiamo dal tuo evento": persone e allergeni chiesti all'inizio del preventivo (finestra e assistente).
// Si salvano nello stesso stato del preventivo (localStorage "gl-prev"), così il passo "I tuoi dati"
// li ritrova già compilati: nPers = numero di persone, F.int = intolleranze o allergie.
// F.evento = tipo di evento (stesse voci del passo "I tuoi dati", vedi TIPI in site.js).
// F.al = intolleranze dichiarate, F.altro = scritte a mano, F.alN = per quante persone. Non nascondono prodotti:
// arrivano nella richiesta e per loro si propone un'alternativa dopo la richiesta (scelta di Simone, 27/12/2026: niente filtri né interruttori in Specialità). F.soloVeg filtra.

export type Evento = { persone: number; tipo: string; al: string[]; altro: string[]; quanti: number; veg: boolean };

/** Parole con cui i clienti indicano gli allergeni del listino. */
const SINONIMI: Record<string, string[]> = {
  glutine: ['glutine', 'celiac', 'celiachia', 'grano', 'frumento'],
  latte: ['latte', 'lattosio', 'latticini', 'formaggi', 'formaggio', 'caseina'],
  uova: ['uova', 'uovo'],
  'frutta a guscio': ['frutta a guscio', 'frutta secca', 'noci', 'nocciole', 'mandorle', 'pistacchi', 'pistacchio'],
  pesce: ['pesce', 'tonno', 'salmone', 'alici'],
  crostacei: ['crostacei', 'gamberi', 'gamberetti', 'scampi'],
  sedano: ['sedano'], soia: ['soia'], sesamo: ['sesamo'], senape: ['senape'],
  solfiti: ['solfiti', 'solfito'],
};

export const norm = (x: string) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
export const esc = (x: string) => x.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function stato(): any {
  try { return JSON.parse(localStorage.getItem('gl-prev') || '{}') || {}; } catch { return {}; }
}

/** C'è già qualcosa nel preventivo? */
export function preventivoIniziato() {
  const s = stato();
  return [...Object.values(s.qty || {}), ...Object.values(s.mq || {})].some((q) => +(q as number) > 0);
}

export function leggiEvento(): Evento {
  const s = stato(), F = s.F || {};
  return { persone: +s.nPers || 0, tipo: F.evento || '', al: (F.al || []).filter((a: string) => a !== 'glutine'), altro: F.altro || [], quanti: +F.alN || 0, veg: !!F.soloVeg };
}

/** Testo per il campo "Intolleranze o allergie" della richiesta. */
export const testoAllergeni = (e: Evento) => {
  const v = [...e.al.map((a) => (a === 'latte' ? 'latte e lattosio' : a)), ...e.altro].join(', ');
  return v && e.quanti ? `${v} (${e.quanti} ${e.quanti === 1 ? 'persona' : 'persone'})` : v;
};

export function salvaEvento(e: Evento) {
  const s = stato(), F = s.F || {};
  const prima = testoAllergeni(leggiEvento());
  // quello che il cliente ha scritto a mano nell'ultimo passo non si tocca
  if (!F.int || F.int === prima) F.int = testoAllergeni(e);
  else {
    // ma si aggiunge quello che manca, così la richiesta che ci arriva è completa
    const nuovi = [...e.al, ...e.altro].filter((x) => !(F.al || []).includes(x) && !(F.altro || []).includes(x) && !norm(F.int).includes(norm(x)));
    if (nuovi.length) F.int += ', ' + nuovi.join(', ');
  }
  s.qty ||= {}; s.mq ||= {}; s.nPers = e.persone;
  s.F = { ...F, evento: e.tipo, al: e.al, altro: e.altro, alN: e.al.length + e.altro.length ? e.quanti : 0, soloVeg: e.veg };
  try { localStorage.setItem('gl-prev', JSON.stringify(s)); sessionStorage.removeItem('gl-tutti'); } catch { /* niente */ }
  dispatchEvent(new Event('gl-evento'));
}

/** "No", "nessuna", "no grazie"… ma non "no lattosio", che è un'intolleranza. */
export const nessuno = (x: string) => /^(no|nessun[oa]?|niente|nulla|grazie|allergi[ae]|allergen[ei]|intolleranz[ae]|particolar[ei]|non ce ne sono|non ci sono| )+$/.test(norm(x));

/** Divide un testo libero in allergeni del listino e altro. */
export function capisci(testo: string): { al: string[]; altro: string[]; veg: boolean } {
  const al = new Set<string>(), altro: string[] = [];
  let veg = false;
  for (const pezzo of testo.split(/[,;\n]| e | ed /i).map((x) => x.trim()).filter((x) => x && !nessuno(x))) {
    const n = ` ${norm(pezzo)} `;
    let ok = false;
    for (const [a, parole] of Object.entries(SINONIMI)) if (parole.some((p) => n.includes(` ${p}`))) { al.add(a); ok = true; }
    if (/ vegetarian/.test(n)) { veg = true; ok = true; }
    if (!ok) altro.push(pezzo.slice(0, 40));
  }
  return { al: [...al], altro, veg };
}

/** Solo "vegetariani" filtra i prodotti: le intolleranze non nascondono nulla. */
export const filtra = (e: Evento) => e.veg;
export const adatto = (e: Evento, veg: boolean) => !e.veg || veg;

/** Avvisi di un menu rispetto alle scelte del cliente. */
export const avvisiMenu = (e: Evento): string[] => (e.veg ? ['Non è pensato solo per vegetariani.'] : []);
