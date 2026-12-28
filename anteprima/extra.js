// Albero nel vento + cursore a farfalla. Condiviso da tutte le pagine.
{
  // Un albero a linea con la chioma mossa dal vento
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const LEAF = 'M0 0 C-1.1 -.9 -1.25 -3 0 -4.3 C1.25 -3 1.1 -.9 0 0Z';
  // chioma a nuvole: contorno a festoni, irregolare
  const blob = (cx, cy, rx, ry, n) => {
    const pts = Array.from({ length: n }, (_, i) => {
      const t = i / n * Math.PI * 2 + rnd() * .15, j = .9 + rnd() * .18;
      return [cx + Math.cos(t) * rx * j, cy + Math.sin(t) * ry * j * (Math.sin(t) > 0 ? .8 : 1)];
    });
    let d = `M${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, k = 1.32 + rnd() * .12;
      d += ` Q${(cx + (mx - cx) * k).toFixed(2)} ${(cy + (my - cy) * k).toFixed(2)} ${q[0].toFixed(2)} ${q[1].toFixed(2)}`;
    });
    return d + 'Z';
  };
  // piccoli segni dentro la chioma, come foglie accennate
  const marks = (cx, cy, rx, ry, n) => Array.from({ length: n }, () => {
    const x = cx + (rnd() - .5) * rx * 1.1, y = cy + (rnd() - .5) * ry * .9, w = 1.2 + rnd();
    return `M${(x - w).toFixed(2)} ${y.toFixed(2)} Q${x.toFixed(2)} ${(y + 1).toFixed(2)} ${(x + w).toFixed(2)} ${(y - .2).toFixed(2)}`;
  }).join(' ');
  // foglioline sul bordo che vibrano
  const edge = (cx, cy, rx, ry, angs) => angs.map(a => {
    const t = a * Math.PI / 180, x = cx + Math.cos(t) * rx * 1.02, y = cy + Math.sin(t) * ry * (Math.sin(t) > 0 ? .86 : 1.02);
    return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(a + 90).toFixed(0)}) scale(.6)"><path class="lf" style="--d:-${(rnd() * 3).toFixed(2)}s;--f:${(1.1 + rnd() * 1.2).toFixed(2)}s" d="${LEAF}"/></g>`;
  }).join('');
  // [base del ramo x, y, centro x, y, raggio x, y, festoni, segni, foglioline (angoli), ramo]
  const clusters = [
    [30.5, 23, 30, 11, 11, 7.4, 11, 4, [-140, -95, -50], 'M30.5 23 C30.6 20 30.3 16.6 30 13 M30.2 17.4 C28.6 15.6 27.4 14 26.6 12 M30.1 16 C31.8 14.4 33 12.8 33.8 11'],
    [30.2, 26.5, 20.2, 17.6, 8, 5.6, 9, 3, [175, 140], 'M30.2 26.5 C27 24.2 23.8 22 20.4 20'],
    [30.4, 25.6, 39.8, 17.2, 8, 5.6, 9, 3, [5, 40], 'M30.4 25.6 C33.4 23.2 36.6 21.2 39.6 19.6']
  ];
  const treeSvg = `<svg class="albero" viewBox="0 0 60 40" aria-hidden="true">
    <path class="suolo" d="M17 39.4 C24 39 36 39 43 39.4"/>
    <path d="M29.3 39.4 C29.8 35 30 31 30.2 27 C30.3 25.4 30.4 24 30.5 23 M30.9 39.4 C30.6 35.6 30.8 31 30.9 27.4"/>
    ${clusters.map(([bx, by, cx, cy, rx, ry, n, m, angs, br], i) => `<g class="cl" style="transform-origin:${bx}px ${by}px;--d:-${(i * 1.3).toFixed(1)}s"><path d="${br}"/><path class="chioma" d="${blob(cx, cy, rx, ry, n)}"/><path class="segni" d="${marks(cx, cy, rx, ry, m)}"/>${edge(cx, cy, rx, ry, angs)}</g>`).join('')}
    <g class="vola"><g transform="scale(.6)"><path d="${LEAF}"/></g></g>
  </svg>`;
  const css = document.createElement('style');
  css.textContent = `
    .fiore .albero{width:78px;height:52px;margin:-8px 0}
    .brand .fiore .albero{width:32px;height:22px;margin:0;vertical-align:-4px}
    .albero path{fill:none;stroke:currentColor;stroke-width:.7;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
    .albero .lf,.albero .vola path,.albero .chioma{fill:var(--bg)}
    .albero .segni{opacity:.45}
    .albero .suolo{opacity:.35}
    .albero .cl{transform-box:view-box;animation:vento 7s ease-in-out infinite;animation-delay:var(--d)}
    .albero .lf{transform-box:fill-box;transform-origin:50% 100%;animation:fremito var(--f) ease-in-out infinite alternate;animation-delay:var(--d)}
    .albero .vola{transform-box:view-box;animation:vola 9s ease-in infinite}
    @keyframes vento{0%,100%{transform:rotate(0) skewX(0)}18%{transform:rotate(2.6deg) skewX(-2deg)}30%{transform:rotate(-.8deg) skewX(.5deg)}48%{transform:rotate(3.6deg) skewX(-3deg)}62%{transform:rotate(.6deg)}80%{transform:rotate(1.8deg) skewX(-1deg)}}
    @keyframes fremito{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
    @keyframes vola{0%,55%{transform:translate(46px,18px) rotate(0);opacity:0}60%{opacity:1}100%{transform:translate(60px,34px) rotate(300deg);opacity:0}}
    @media(prefers-reduced-motion:reduce){.albero *{animation:none!important}.albero .vola{display:none}}`;
  document.head.append(css);
  document.querySelectorAll('.fiore').forEach(el => { el.innerHTML = treeSvg; });

  // Cursore a farfalla, sempre visibile: solo con mouse, e non se l'utente preferisce meno movimento
  if (matchMedia('(pointer:fine)').matches) {
    const cur = document.createElement('div');
    cur.className = 'finder';
    cur.innerHTML = '<svg viewBox="0 0 44 36" aria-hidden="true"><g class="w"><path d="M22 17 C17 6 6 3 5 10 C4.5 15 12 18 22 18.5"/><path d="M22 18.5 C14 20 9 25 11.5 29 C14 32 19.5 26 22 21"/></g><g class="w w2"><g transform="translate(44 0) scale(-1 1)"><path d="M22 17 C17 6 6 3 5 10 C4.5 15 12 18 22 18.5"/><path d="M22 18.5 C14 20 9 25 11.5 29 C14 32 19.5 26 22 21"/></g></g><path d="M22 12 L22 25"/><path d="M21.6 12.5 C20 8 18 6.5 16.5 6"/><path d="M22.4 12.5 C24 8 26 6.5 27.5 6"/></svg><span></span>';
    document.body.append(cur);
    document.documentElement.classList.add('bf');
    let x = 0, y = 0, raf = 0;
    const move = () => { cur.style.transform = `translate(${x}px,${y}px)`; raf = 0; };
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      const t = e.target.closest('.editing') ? null : e.target.closest('[data-finder]');
      cur.classList.add('vis');
      cur.classList.toggle('on', !!t);
      if (t) cur.querySelector('span').textContent = t.dataset.finder;
      if (!raf) raf = requestAnimationFrame(move);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => cur.classList.remove('on', 'vis'));
  }
}
