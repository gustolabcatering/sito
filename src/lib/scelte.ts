// Cosa si vede nella pagina Specialità. Due modi, alternativi:
// - una categoria intera, dalle chip della barra: data-vista = "tutti" | "menu" | "salato"…
// - più categorie o sottocategorie insieme, dalle caselle di "Filtri": data-vista = "scelte" e data-scelte = foglie.
// Foglia = "categoria/sottocategoria" (es. "salato/Fritti", "menu/cl", "contorni/" se non ha sottocategorie).
const pagina = () => document.querySelector<HTMLElement>('[data-vista]'); // solo nella pagina Specialità

export const vista = () => pagina()?.dataset.vista ?? '';
export const scelte = (): string[] => (vista() === 'scelte' ? JSON.parse(pagina()!.dataset.scelte || '[]') : []);
/** La foglia va mostrata con la scelta attuale? */
export function siVede(foglia: string, v = vista(), s = scelte()) {
  return v === 'tutti' || (v === 'scelte' ? s.includes(foglia) : foglia.startsWith(v + '/'));
}
export function mostra(cat: string, foglie: string[] = []) {
  const p = pagina(); if (!p) return;
  p.dataset.cerca = ''; // scegliere una categoria chiude la ricerca
  p.dataset.vista = cat; p.dataset.scelte = JSON.stringify(foglie);
  history.replaceState(null, '', cat === 'tutti' || cat === 'scelte' ? location.pathname : '#' + cat);
  dispatchEvent(new Event('gl-categoria'));
}

// ---- ricerca per nome: vale su tutto il catalogo, qualunque categoria sia scelta ----
export const cercato = () => pagina()?.dataset.cerca ?? '';
export const piatto = (x: string) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
/** Tutte le parole cercate devono esserci, all'inizio di una parola ("la" trova lasagna, non salato). "lasagne" trova anche "lasagna": si toglie la vocale finale. */
export function trova(testo: string, q = cercato()) {
  const t = ' ' + piatto(testo);
  return piatto(q).split(' ').every((p) => t.includes(' ' + (p.length > 4 ? p.replace(/[aeio]$/, '') : p)));
}
export function cerca(q: string) {
  const p = pagina(); if (!p) return;
  p.dataset.cerca = q.trim();
  // si cerca ovunque: la categoria scelta prima si toglie, così barra e filtri dicono il vero
  if (p.dataset.cerca && p.dataset.vista !== 'tutti') {
    p.dataset.vista = 'tutti'; p.dataset.scelte = '[]';
    history.replaceState(null, '', location.pathname);
    dispatchEvent(new Event('gl-categoria'));
  } else dispatchEvent(new Event('gl-cerca'));
}
