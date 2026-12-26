// Loti sull'acqua animati + cursore a mirino. Condiviso da tutte le pagine.
{
  // Loti sull'acqua, semplificati da una stampa: due fiori con le punte rosa, un bocciolo, un fiore piccolo, foglie ondulate e riflessi
  const P = 'M0 0 C-3.6 -3 -3.8 -10 0 -14 C3.8 -10 3.6 -3 0 0Z';
  // anelli di petali: esterni quasi distesi, poi quelli di mezzo, poi il cuore dritto
  const ring = [[-84, .7], [84, .7], [-64, .82], [64, .82], [-44, .92], [44, .92], [-26, 1], [26, 1], [-10, .95], [10, .95], [0, .85]];
  const lotus = (x, y, k, d0) => `<g transform="translate(${x} ${y}) scale(${k})">${ring.map(([a, s], i) => `<path class="p" style="--a:${a}deg;--s:${s};--d:-${(d0 + i * .15).toFixed(2)}s" d="${P}"/>`).join('')}</g>`;
  const bud = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="p" style="--a:-14deg;--s:.9;--d:0s" d="${P}"/><path class="p" style="--a:14deg;--s:.9;--d:-1s" d="${P}"/><path class="p" style="--a:0deg;--s:1;--d:-2s" d="${P}"/></g>`;
  const ripples = [[14,61,4],[24,64,6],[38,61,4],[50,66,5],[64,60,3],[80,64,6],[94,61,4],[104,64,4],[32,67,3],[70,67,4],[90,67,3],[56,58,3]];
  const flower = `<svg viewBox="0 0 120 70">
    <defs><linearGradient id="pg" x1="0" y1="1" x2="0" y2="0"><stop offset=".45" style="stop-color:var(--pk)"/><stop offset="1" style="stop-color:var(--tip)"/></linearGradient><linearGradient id="wg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--wt);stop-opacity:0"/><stop offset=".18" style="stop-color:var(--wt)"/><stop offset=".82" style="stop-color:var(--wt)"/><stop offset="1" style="stop-color:var(--wt);stop-opacity:0"/></linearGradient></defs>
    <path fill="url(#wg)" d="M-6 61 C10 54.5 40 55 60 55.5 C82 55 110 54.5 126 61 C110 68.5 82 70 60 70 C38 70 10 68.5 -6 61Z"/>
    ${ripples.map(([x, y, w], i) => `<ellipse class="wl" style="--d:-${(i * .6).toFixed(1)}s" cx="${x}" cy="${y}" rx="${w}" ry=".7"/>`).join('')}
    <path class="st" d="M44 62 C44 50 42 36 43 22"/><path class="st" d="M26 60 C26 50 25.5 42 26 35"/><path class="st" d="M104 60 C104 56 103 53 103 50"/>
    <path class="ld" d="M22 40 C30 44 44 45 58 41 C54 44 44 47 32 46 C27 45 24 43 22 40Z"/>
    <path class="lf2" d="M18 37 C20 32 26 33 30 30 C35 27 40 31 46 29 C52 27 56 31 60 33 C61 37 58 40 58 41 C48 44 36 44 26 41 C21 40 18 39 18 37Z"/><path class="vn" d="M40 40 L24 35 M40 40 L32 31 M40 40 L42 30 M40 40 L52 30 M40 40 L58 36"/>
    ${bud(26, 35, .62)}
    <g class="sw">${lotus(43, 22, .95, 0)}</g>
    <path class="ld" d="M6 52 C16 58 34 59 50 54 C46 58 34 61 20 59 C12 58 8 55 6 52Z"/>
    <path class="lf" d="M2 49 C4 44 10 45 14 42 C19 39 25 43 31 41 C37 39 42 43 48 42 C52 41 55 45 54 49 C50 53 52 54 50 54 C38 57 22 57 10 54 C5 53 2 51 2 49Z"/><path class="vn" d="M28 53 L8 47 M28 53 L16 43.5 M28 53 L28 42 M28 53 L40 41.5 M28 53 L51 46"/>
    <path class="st" d="M82 64 C82 54 80 46 78 38"/>
    <g class="sw sw2">${lotus(78, 38, 1.05, 2)}</g>
    <path class="ld" d="M56 57 C66 62 86 63 104 58 C98 62 84 64 70 63 C62 62 58 60 56 57Z"/>
    <path class="lf2" d="M52 54 C55 49 61 51 66 48 C71 45 77 50 83 48 C89 46 94 50 100 49 C105 48 108 52 107 55 C104 58 106 58 104 58 C90 61 72 61 60 58 C55 57 52 56 52 54Z"/><path class="vn" d="M80 58 L58 53 M80 58 L68 49 M80 58 L82 48 M80 58 L94 49 M80 58 L105 54"/>
    <g transform="translate(103 50) scale(.55)">${ring.slice(0, 8).map(([a, s], i) => `<path class="p" style="--a:${a * .7}deg;--s:${s};--d:-${i * .2}s" d="${P}"/>`).join('')}<ellipse class="ye" cx="0" cy="-9" rx="4.5" ry="1.6"/></g>
  </svg>`;
  document.querySelectorAll('.fiore').forEach((el, n) => { el.innerHTML = flower.replace('id="pg"', `id="pg${n}"`).replace('id="wg"', `id="wg${n}"`).replace('url(#wg)', `url(#wg${n})`); el.querySelectorAll('.p').forEach(p => { p.style.fill = `url(#pg${n})`; }); });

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
