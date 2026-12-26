// Loti sull'acqua animati + cursore a mirino. Condiviso da tutte le pagine.
{
  // Un loto a linea sull'acqua, con la sua foglia e i riflessi
  const P = 'M0 0 C-3.6 -3 -3.8 -10 0 -14 C3.8 -10 3.6 -3 0 0Z';
  // anelli di petali: esterni quasi distesi, poi quelli di mezzo, poi il cuore dritto
  const ring = [[-84, .7], [84, .7], [-64, .82], [64, .82], [-44, .92], [44, .92], [-26, 1], [26, 1], [-10, .95], [10, .95], [0, .85]];
  const lotus = (x, y, k, d0) => `<g transform="translate(${x} ${y}) scale(${k})">${ring.map(([a, s], i) => `<path class="p" style="--a:${a}deg;--s:${s};--d:-${(d0 + i * .15).toFixed(2)}s" d="${P}"/>`).join('')}</g>`;
  const bud = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="p" style="--a:-14deg;--s:.9;--d:0s" d="${P}"/><path class="p" style="--a:14deg;--s:.9;--d:-1s" d="${P}"/><path class="p" style="--a:0deg;--s:1;--d:-2s" d="${P}"/></g>`;
  const ripples = [[40,61,4],[52,64,6],[66,61,3],[78,64,5],[88,61,3],[60,67,4],[46,67,3],[74,67,3]];
  const flower = `<svg viewBox="0 0 120 70">
    <path class="wv" d="M24 59 C34 58 42 60 52 59.2 C62 58.5 72 60.2 84 59.2 C90 58.8 94 59.3 98 59.6"/>
    ${ripples.map(([x, y, w], i) => `<ellipse class="wl" style="--d:-${(i * .6).toFixed(1)}s" cx="${x}" cy="${y}" rx="${w}" ry=".7"/>`).join('')}
    <path class="st" d="M61 57 C61.5 48 60 40 60 30"/>
    <path class="lf" d="M56 56.5 L63.98 59.68 A17 3.6 0 1 0 59.53 60.02 Z"/><path class="vn" d="M56 56.5 L50.19 59.88 M56 56.5 L41.28 58.3 M56 56.5 L39.26 55.87 M56 56.5 L45.07 53.74 M56 56.5 L56.0 52.9 M56 56.5 L66.93 53.74 M56 56.5 L72.74 55.87 M56 56.5 L71.97 57.73"/>
    <g class="sw">${lotus(60, 30, 1.25, 0)}</g>
  </svg>`;
  document.querySelectorAll('.fiore').forEach(el => { el.innerHTML = flower; });

  // Cursore a mirino: solo con mouse, e non se l'utente preferisce meno movimento
  if (matchMedia('(pointer:fine)').matches) {
    const cur = document.createElement('div');
    cur.className = 'finder';
    cur.innerHTML = '<svg viewBox="0 0 44 36" aria-hidden="true"><g class="w"><path d="M22 17 C17 6 6 3 5 10 C4.5 15 12 18 22 18.5"/><path d="M22 18.5 C14 20 9 25 11.5 29 C14 32 19.5 26 22 21"/></g><g class="w w2"><g transform="translate(44 0) scale(-1 1)"><path d="M22 17 C17 6 6 3 5 10 C4.5 15 12 18 22 18.5"/><path d="M22 18.5 C14 20 9 25 11.5 29 C14 32 19.5 26 22 21"/></g></g><path d="M22 12 L22 25"/><path d="M21.6 12.5 C20 8 18 6.5 16.5 6"/><path d="M22.4 12.5 C24 8 26 6.5 27.5 6"/></svg><span></span>';
    document.body.append(cur);
    let x = 0, y = 0, raf = 0;
    const move = () => { cur.style.transform = `translate(${x}px,${y}px)`; raf = 0; };
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      const t = e.target.closest('[data-finder]');
      cur.classList.toggle('on', !!t);
      if (t) cur.querySelector('span').textContent = t.dataset.finder;
      if (!raf) raf = requestAnimationFrame(move);
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  }
}
