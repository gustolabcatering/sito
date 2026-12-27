// Gustino vivo: ogni tanto batte gli occhi, fa l'occhiolino, sorride o si dondola. Un gesto breve, poi fermo.
// Gli stili dei gesti (.g-…) sono in Contatti.astro. Con "riduci movimento" non parte nulla.
const GESTI = ['occhiolino', 'sorriso', 'battito', 'dondolo'];
export function anima(svg: Element | null, primo = 3000) {
  if (!svg) return;
  let i = 0;
  const gesto = () => {
    const fermo = document.hidden || !svg.getClientRects().length || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fermo) {
      const c = 'g-' + GESTI[i++ % GESTI.length];
      svg.classList.add(c); setTimeout(() => svg.classList.remove(c), 1500);
    }
    setTimeout(gesto, 5000 + Math.random() * 4000);
  };
  setTimeout(gesto, primo);
}
