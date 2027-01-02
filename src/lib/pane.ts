// Scelta del pane di bottoncini gourmet e tramezzini nelle schede prodotto e in "Dettagli".
// Vale anche per le varianti di un prodotto (tiramisù: caffè o orzo), che cambiano la descrizione.
// Ogni pane è un prodotto a sé nel preventivo (data-id): cambiando pane cambia l'immagine e la zona "Aggiungi".
/** Chi torna sulla pagina ritrova il pane che ha già nel preventivo, con la sua quantità */
export function paneScelto(dove: ParentNode) {
  let q: Record<string, number> = {};
  try { q = JSON.parse(localStorage.getItem('gl-prev') || '{}').qty || {}; } catch { /* niente preventivo salvato */ }
  dove.querySelectorAll<HTMLElement>('.pani').forEach((z) => {
    const b = [...z.querySelectorAll<HTMLElement>('[data-pane]')], in_ = b.filter((x) => q[x.dataset.id!] > 0);
    if (in_.length && !in_.some((x) => x.getAttribute('aria-pressed') === 'true')) in_[0].click();
  });
}
export function legaPane() {
  if ((window as any).__pane) return; (window as any).__pane = true;
  document.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.pani [data-pane]');
    const da = b?.closest<HTMLElement>('[data-gusto]');
    if (!b || !da) return; // nella pagina animata ci pensa la pagina
    const k = b.dataset.pane!;
    document.querySelectorAll<HTMLElement>(`[data-gusto="${da.dataset.gusto}"]`).forEach((z) => {
      z.querySelectorAll<HTMLElement>('.pani [data-pane]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.pane === k)));
      z.querySelectorAll<HTMLElement>('[data-variante]').forEach((x) => (x.hidden = x.dataset.variante !== k));
      z.querySelectorAll('.pane-nome').forEach((x) => (x.textContent = b.dataset.nome!));
      z.querySelectorAll<HTMLImageElement>('img[data-scont]').forEach((i) => {
        i.srcset = ''; i.src = i.src.replace(/-(classico|barbabietola|curcuma|orzo|integrale)-(\d+)\.webp/, `-${k}-$2.webp`);
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) i.animate([{ scale: '1 1' }, { scale: '1.06 .9', offset: 0.3 }, { scale: '.97 1.05', offset: 0.6 }, { scale: '1 1' }], { duration: 420, easing: 'ease-out' });
      });
      const a = z.querySelector<HTMLElement>('[data-acq]');
      if (a) { a.dataset.i = b.dataset.id; a.querySelectorAll('.stp, .stima, .gusti-btn').forEach((x) => x.remove()); }
    });
    dispatchEvent(new Event('gl-ridisegna'));
  });
  paneScelto(document);
}
