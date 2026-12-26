// Scena animata delle pagine "Bottoncini gourmet" e "Tramezzini" (stile in src/styles/scena.css).
// Slider orizzontale: si scorre col dito (o con frecce, pallini, tastiera, mouse) e il prodotto rotola seguendo il movimento, lo sfondo cambia colore.
// Con "riduci movimento" resta tutto fermo: i gusti sono sezioni normali.
type Opzioni = { pani: string[]; suPane: (b: HTMLElement, art: HTMLElement) => void; conSemi?: boolean; ribalta?: boolean };
export function avviaScena({ pani, suPane, conSemi = false, ribalta = false }: Opzioni) {
  const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
  const scena = $('.gm .scena');
  const gusti = [...scena.querySelectorAll<HTMLElement>('.gusto')];
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- scelta del pane: stessa inquadratura, cambia solo l'impasto ---- */
  function carica(art: HTMLElement, p: string) {
    const box = $('.pane', art);
    let i = box.querySelector<HTMLImageElement>(`[data-p="${p}"]`);
    if (!i) {
      const primo = box.querySelector('img')!, b = art.dataset.base + p;
      i = new Image(1200, 1200);
      i.dataset.p = p; i.alt = primo.alt; i.sizes = primo.sizes; i.draggable = false; i.decoding = 'async';
      i.srcset = `${b}-700.webp 700w, ${b}-1200.webp 1200w`; i.src = `${b}-1200.webp`;
      primo.parentElement!.append(i);
    }
    return i;
  }
  const morde = (el: Element | null) => { if (el && !fermo) el.animate([{ scale: '1 1', translate: '0 0' }, { scale: '1.08 .86', translate: '0 6%', offset: 0.25 }, { scale: '.95 1.07', translate: '0 -5%', offset: 0.55 }, { scale: '1.02 .98', translate: '0 1%', offset: 0.8 }, { scale: '1 1', translate: '0 0' }], { duration: 560, easing: 'ease-out' }); };
  scena.addEventListener('click', (ev) => {
    const t = ev.target as HTMLElement, art = t.closest<HTMLElement>('.gusto');
    if (t.closest('.slitta') && (ev as PointerEvent).pointerType !== 'mouse') morde($('.gusto:not([inert]) .pane .su', scena));
    if (!art) return;
    if (t.closest('.pane, .add, [data-c="+"]')) morde($('.pane .su', art));
    const b = t.closest<HTMLElement>('[data-pane]');
    if (b) suPane(b, art);
  });
  /** mostra nel gusto l'immagine con quel pane, appena è pronta */
  function mostra(art: HTMLElement, p: string, rimbalza = true) {
    const i = carica(art, p);
    art.dataset.mostra = p;
    i.decode().catch(() => {}).then(() => {
      if (art.dataset.mostra !== p) return; // nel frattempo ne è stato scelto un altro
      art.querySelectorAll('.pane img').forEach((x) => x.classList.toggle('su', x === i));
      if (rimbalza) morde(i);
    });
  }
  /** la zona "Aggiungi" passa a un altro prodotto del preventivo e ne mostra la quantità */
  function prodotto(art: HTMLElement, id: string) {
    const acq = $('[data-acq]', art);
    acq.dataset.i = id; acq.querySelectorAll('.stp, .stima, .gusti-btn').forEach((x) => x.remove());
  }
  new IntersectionObserver(([e]) => document.body.classList.toggle('oltre', e.isIntersecting || e.boundingClientRect.top < 0 || !!document.querySelector('.fab[aria-expanded="true"]')), { rootMargin: '0px 0px -25% 0px' }).observe($('.gm .tutti'));

  /* ---- scena: si muove con lo slider ---- */
  if (!fermo) {
    const semi = $('.semi', scena), N = gusti.length;
    // scorrimento vero del browser, trasparente sopra la scena: così il movimento segue il dito ed è fluido anche su iPhone
    const slitta = document.createElement('div');
    slitta.className = 'slitta'; slitta.setAttribute('aria-hidden', 'true'); slitta.tabIndex = -1;
    slitta.innerHTML = '<span></span>'.repeat(N);
    const freccia = (c: string, nome: string, d: string) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = `freccia ${c}`; b.setAttribute('aria-label', nome);
      b.innerHTML = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
      return b;
    };
    const prima = freccia('prima', 'Gusto precedente', 'm15 5-7 7 7 7'), dopo = freccia('dopo', 'Gusto successivo', 'm9 5 7 7-7 7');
    scena.append(slitta, prima, dopo);
    const S = Array.from({ length: !conSemi ? 0 : innerWidth <= 820 ? 10 : 22 }, (_, i) => {
      const r = (k: number) => { const v = Math.sin((i + 1) * k) * 1e4; return v - Math.floor(v); };
      const e = document.createElement('span'), f = 0.3 + r(3.7);
      e.className = 'seme'; e.style.left = `${r(12.9) * 100}%`; e.style.setProperty('--s', `${(7 + f * 11).toFixed(1)}px`);
      semi.append(e);
      return { e, x: r(12.9), o: 0.5 + f * 0.4, y: r(7.3), f, a: r(5.1) * 360 };
    });
    const G = gusti.map((a) => ({ a, c: a.dataset.c!.split(',').map(Number), scuro: a.classList.contains('scuro'), h: $('h2', a), p: $('.pane', a), o: $('.ombra', a), t: [...a.querySelectorAll<HTMLElement>('.testo')], via: undefined as boolean | undefined, d: 9 }));
    const punti = [...scena.querySelectorAll<HTMLElement>('.punti button')], titolo = $('h1', scena), nav = $('.punti', scena), tinta = $('.tinta', scena);
    const lim = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v)), liscia = (t: number) => t * t * (3 - 2 * t);
    const tratto = (d: number) => lim(d, -1, 1);
    let W = 0, H = 0, B = 0, vis = -1, entra = false, inizio = 0, cap = 0, attesa = 0, mostrato = -1, ultimo = 0, base = -1;
    function misura() {
      const largo = W;
      W = scena.clientWidth; H = scena.clientHeight; B = G[0].p.offsetWidth;
      if (largo && largo !== W && vis >= 0) slitta.scrollLeft = vis * slitta.clientWidth; // telefono girato: resta sullo stesso gusto
      for (const x of G) { // i nomi lunghi si stringono per stare nello schermo
        x.h.style.fontSize = '';
        const r = document.createRange(); r.selectNodeContents(x.h);
        const w = r.getBoundingClientRect().width;
        if (w > W * 0.92) x.h.style.fontSize = `${(parseFloat(getComputedStyle(x.h).fontSize) * W * 0.92) / w}px`;
      }
      G.forEach((x) => (x.d = 9)); chiedi();
    }
    const pos = () => lim(slitta.scrollLeft / (slitta.clientWidth || 1), 0, N - 1);
    function disegna(p: number, avvio: number) {
      const pp = Math.min(p, N - 1), k = Math.min(Math.floor(pp), N - 2), l = liscia(lim(pp - k));
      if (k !== base) { // due colori fermi, uno sopra l'altro: scorrendo cambia solo l'opacità, che al telefono non costa nulla
        base = k; scena.style.background = `rgb(${G[k].c})`; tinta.style.background = `rgb(${G[k + 1].c})`;
      }
      tinta.style.opacity = l.toFixed(3);
      const att = Math.round(pp), dist = W / 2 + B * 0.62;
      G.forEach((x, i) => {
        let d = tratto(pp - i);
        if (i === 0 && avvio < 1) d = -(1 - avvio);
        // il gusto vicino resta pronto fuori dallo schermo: nasconderlo e rimostrarlo farebbe scattare lo scorrimento
        const via = Math.abs(pp - i) > 1.6;
        if (via !== x.via) { x.via = via; x.a.classList.toggle('nascosto', via); }
        if (via || (x.d === d && Math.abs(d) >= 1)) return;
        x.d = d;
        // un bottoncino rotola; un tramezzino a triangolo si ribalta sugli angoli, con piccoli salti
        const giro = ribalta ? -d * 240 : ((-d * dist) / (B / 2)) * 57.3, salto = -Math.abs(Math.sin(d * Math.PI * 2)) * B * (ribalta ? 0.12 : 0.06);
        x.p.style.transform = `translate3d(${-d * dist}px,${salto}px,0) rotate(${giro}deg)`;
        x.o.style.transform = `translate3d(${-d * dist}px,0,0) scale(${1 + (salto / B) * 3})`;
        x.h.style.opacity = String(lim(1 - Math.abs(d) * 2.2)); x.h.style.transform = `translate3d(${-d * W * 0.35}px,0,0)`;
        x.t.forEach((t) => { t.style.opacity = String(lim(1 - Math.abs(d) * 3.2)); t.style.transform = `translateY(${Math.abs(d) * 60}px)`; });
      });
      if (att !== vis) {
        vis = att;
        for (const j of [att, att + 1, att - 1]) G[j]?.a.querySelector('img')!.setAttribute('loading', 'eager'); // il vicino si carica prima di arrivare
        punti.forEach((b, i) => b.setAttribute('aria-current', String(i === att)));
        G.forEach((x, i) => (x.a.inert = i !== att));
        scena.classList.toggle('semi-neri', G[att].a.id === 'vesuvio');
        prima.disabled = att === 0; dopo.disabled = att === N - 1;
        nav.style.color = titolo.style.color = prima.style.color = dopo.style.color = G[att].scuro ? '#3b1420' : '#fff';
      }
      clearTimeout(attesa); attesa = window.setTimeout(() => pani.forEach((p) => carica(G[vis].a, p)), 700); // gli altri pani solo da fermi
      const stretto = W <= 820;
      for (const s of S) { // i semi svaniscono dietro nome e testi, per non disturbare la lettura
        const y = (((s.y - p * s.f * 0.75) % 1) + 1) % 1;
        const giu = stretto ? lim(((H < 640 ? 0.5 : 0.6) - y) / 0.06) : s.x < 0.32 || s.x > 0.66 ? lim((0.48 - y) / 0.06) : 1, su = lim((y - (stretto ? 0.24 : 0.36)) / 0.06);
        s.e.style.opacity = (s.o * giu * su).toFixed(2);
        s.e.style.transform = `translate3d(0,${(y * 1.15 - 0.08) * H}px,0) rotate(${s.a + p * 220 * s.f}deg)`;
      }
    }
    function passo(t: number) {
      cap = 0;
      let av = 1;
      if (entra) { inizio ||= t; av = 1 - (1 - lim((t - inizio) / 1100)) ** 3; if (av >= 1) entra = false; else chiedi(); }
      // segue il dito con un filo di morbidezza, così il movimento resta continuo anche se lo scorrimento arriva a scatti
      const meta = pos(), dt = Math.min(50, t - ultimo || 16); ultimo = t;
      mostrato = mostrato < 0 || Math.abs(meta - mostrato) > 2.5 ? meta : mostrato + (meta - mostrato) * (1 - Math.exp(-dt / 40));
      if (Math.abs(meta - mostrato) < 0.0008) mostrato = meta; else chiedi();
      disegna(mostrato, av);
    }
    function chiedi() { cap ||= requestAnimationFrame(passo); }
    const vai = (k: number, dolce = true) => slitta.scrollTo({ left: lim(k, 0, N - 1) * slitta.clientWidth, behavior: dolce ? 'smooth' : 'instant' });
    slitta.addEventListener('scroll', chiedi, { passive: true });
    new ResizeObserver(misura).observe(scena);
    document.fonts?.ready.then(misura);
    punti.forEach((b, k) => b.addEventListener('click', () => vai(k)));
    prima.addEventListener('click', () => vai(vis - 1)); dopo.addEventListener('click', () => vai(vis + 1));
    scena.addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement).closest('input') || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      e.preventDefault(); vai(vis + (e.key === 'ArrowRight' ? 1 : -1));
    });
    // con il mouse si trascina come col dito
    slitta.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button) return;
      const x0 = e.clientX, s0 = slitta.scrollLeft, k = vis, t0 = e.timeStamp;
      slitta.setPointerCapture(e.pointerId); slitta.classList.add('presa');
      const muovi = (m: PointerEvent) => { slitta.scrollLeft = s0 - (m.clientX - x0); };
      const lascia = (m: PointerEvent) => {
        slitta.removeEventListener('pointermove', muovi); slitta.removeEventListener('pointerup', lascia); slitta.removeEventListener('pointercancel', lascia);
        const d = m.clientX - x0, svelto = Math.abs(d) / (m.timeStamp - t0 || 1) > 0.4;
        if (Math.abs(d) < 6) morde($('.pane .su', gusti[k]));
        vai(Math.abs(d) > W * 0.22 || (svelto && Math.abs(d) > 30) ? k - Math.sign(d) : k);
        setTimeout(() => slitta.classList.remove('presa'), 450);
      };
      slitta.addEventListener('pointermove', muovi); slitta.addEventListener('pointerup', lascia); slitta.addEventListener('pointercancel', lascia);
    });
    document.querySelectorAll<HTMLElement>('.gm [data-vai]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); vai(+a.dataset.vai!, false); scrollTo({ top: 0, behavior: 'smooth' }); }));
    misura();
    const k0 = gusti.findIndex((g) => '#' + g.id === location.hash); // indirizzo diretto a un gusto, es. #nobile
    if (k0 > 0) vai(k0, false);
    const inCima = pos() < 0.2 && k0 < 1;
    disegna(pos(), inCima ? 0 : 1);
    if (inCima) { const via = () => { entra = true; chiedi(); }; $<HTMLImageElement>('.pane .su', gusti[0]).decode().then(via, via); }
  }
  return { scena, gusti, mostra, prodotto, morde };
}
