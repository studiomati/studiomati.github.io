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
    <path class="wv" d="M14 58 C26 56.5 38 59 52 57.5 C66 56 78 59 92 57.5 C100 56.8 104 57.5 106 57.8"/>
    ${ripples.map(([x, y, w], i) => `<ellipse class="wl" style="--d:-${(i * .6).toFixed(1)}s" cx="${x}" cy="${y}" rx="${w}" ry=".7"/>`).join('')}
    <path class="st" d="M62 58 C62 48 60 40 60 30"/>
    <path class="ld" d="M36 51 C46 56 66 57 84 52 C78 56 64 58 50 57 C42 56 38 54 36 51Z"/>
    <path class="lf" d="M32 48 C35 43 41 45 46 42 C51 39 57 44 63 42 C69 40 74 44 80 43 C85 42 88 46 87 49 C84 52 86 52 84 52 C70 55 52 55 40 52 C35 51 32 50 32 48Z"/><path class="vn" d="M60 52 L38 47 M60 52 L48 43 M60 52 L62 42 M60 52 L74 43 M60 52 L85 48"/>
    <g class="sw">${lotus(60, 30, 1.25, 0)}</g>
  </svg>`;
  document.querySelectorAll('.fiore').forEach(el => { el.innerHTML = flower; });

  // Cursore a mirino: solo con mouse, e non se l'utente preferisce meno movimento
  if (matchMedia('(pointer:fine)').matches) {
    const cur = document.createElement('div');
    cur.className = 'finder';
    cur.innerHTML = '<i></i><i></i><i></i><i></i><span></span>';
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
