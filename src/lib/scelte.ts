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
  p.dataset.vista = cat; p.dataset.scelte = JSON.stringify(foglie);
  history.replaceState(null, '', cat === 'tutti' || cat === 'scelte' ? location.pathname : '#' + cat);
  dispatchEvent(new Event('gl-categoria'));
}
