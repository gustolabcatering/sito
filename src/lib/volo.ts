// Animazione di "Aggiungi": la foto del prodotto, in un tondo, vola nel preventivo lasciando qualche briciola.
// Non blocca nulla (il prodotto è già salvato) e non parte con "riduci movimento".
const COLORI = ['#b85c38', '#d99a6c', '#f0c9a4', '#9a4727'];
const fermo = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !('animate' in Element.prototype);
const DURATA = 480;

function pezzo(dove: Element, x: number, y: number, d: number, css = '') {
  const el = document.createElement('span');
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText = `position:fixed;left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px;border-radius:50%;pointer-events:none;z-index:70;${css}`;
  dove.append(el);
  return el;
}

function briciola(dove: Element, x: number, y: number, dx: number, dy: number, ms: number, ritardo = 0) {
  const d = 4 + Math.random() * 6;
  const el = pezzo(dove, x, y, d, `background:${COLORI[Math.floor(Math.random() * COLORI.length)]};opacity:0`);
  el.animate(
    [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(.3)` }],
    { duration: ms, delay: ritardo, easing: 'cubic-bezier(.2,.7,.4,1)' },
  ).finished.catch(() => {}).then(() => el.remove());
}

/** Spruzzo di briciole dal centro di un pulsante */
export function spruzzo(da: DOMRect, dove: Element = document.body, n = 9) {
  if (fermo()) return;
  const x = da.left + da.width / 2, y = da.top + da.height / 2;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.5, r = 26 + Math.random() * 22;
    briciola(dove, x, y, Math.cos(a) * r, Math.sin(a) * r, 420);
  }
}

/** Piccolo rimbalzo (icona, numero, quantità) */
export function rimbalzo(el: Element | null | undefined, forza = 1.25) {
  if (!el || fermo()) return;
  el.animate([{ transform: 'scale(1)' }, { transform: `scale(${forza})`, offset: 0.35 }, { transform: 'scale(.94)', offset: 0.7 }, { transform: 'scale(1)' }], { duration: 340, easing: 'ease-out' });
}

/** Il tondo con la foto va da un punto all'altro seguendo un arco */
export function vola(src: string | undefined, da: DOMRect, a: DOMRect, arrivo: () => void) {
  if (fermo()) return arrivo();
  const D = 72;
  const x0 = da.left + da.width / 2, y0 = Math.max(D, Math.min(innerHeight - D, da.top + da.height / 2));
  const x1 = a.left + a.width / 2, y1 = a.top + a.height / 2;
  const cx = (x0 + x1) / 2 + (x1 >= x0 ? -40 : 40), cy = Math.max(20, Math.min(y0, y1) - 40); // punto alto dell'arco
  const punto = (t: number) => [(1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1];
  const el = pezzo(document.body, x0, y0, D, 'background:#b85c38 center/cover;border:3px solid #fff;box-shadow:0 10px 24px rgba(80,40,20,.35);will-change:transform');
  if (src) el.style.backgroundImage = `url("${src}")`;
  const passi = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12, [x, y] = punto(t);
    const s = t < 0.2 ? 0.6 + t * 2.5 : 1.1 - (t - 0.2) * 1.06; // si gonfia, poi rimpicciolisce
    return { transform: `translate(${x - x0}px,${y - y0}px) scale(${s.toFixed(3)}) rotate(${Math.round(t * 30)}deg)`, opacity: t > 0.95 ? 0.4 : 1 };
  });
  for (let i = 2; i < 12; i++) {
    const [x, y] = punto(i / 12);
    briciola(document.body, x + (Math.random() - 0.5) * 22, y + (Math.random() - 0.5) * 22, (Math.random() - 0.5) * 20, 16 + Math.random() * 20, 380, (i / 12) * DURATA);
  }
  el.animate(passi, { duration: DURATA, easing: 'cubic-bezier(.45,.05,.55,.95)' }).finished.catch(() => {}).then(() => { el.remove(); arrivo(); });
}
