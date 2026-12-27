// "Il tuo preventivo" in testata e nel menu: scontrino con il numero dei prodotti (solo icona in testata, con il nome nel menu).
// Il numero si aggiorna da Carrello.astro nelle pagine del sito e da preventivo.astro nella pagina della richiesta.
export function segnaConto(n: number, totale = '') {
  document.querySelectorAll<HTMLElement>('a[data-cta], a[data-lista]').forEach((a) => {
    a.setAttribute('aria-label', n ? `Il tuo preventivo: ${n} ${n === 1 ? 'prodotto' : 'prodotti'}${totale && `, ${totale}`}` : 'Il tuo preventivo');
    const c = a.querySelector<HTMLElement>('.cnt, .cnt-l');
    if (c) { c.textContent = String(n); c.hidden = !n; }
  });
}
