// Stagno di loti animato + cursore a mirino. Condiviso da tutte le pagine.
{
  // Stagno di loti: un fiore che si schiude e si richiude, due boccioli e le grandi foglie che ondeggiano
  const petals = [[-72, .6], [72, .6], [-48, .78], [48, .78], [-24, .92], [24, .92], [0, 1]];
  const petal = ([a, k]) => `<path class="p${Math.abs(a) < 30 ? ' in' : ''}" style="--a:${a}deg;--s:${k};--d:-${(Math.abs(a) / 72 * .7).toFixed(2)}s" d="M0 0 C-5 -4 -4.6 -10.5 0 -15 C4.6 -10.5 5 -4 0 0Z"/>`;
  const bud = (x, y, k) => `<path class="bud" transform="translate(${x} ${y}) scale(${k})" d="M0 0 C-3.6 -2.5 -3.4 -8 0 -12 C3.4 -8 3.6 -2.5 0 0Z"/><path class="st" transform="translate(${x} ${y}) scale(${k})" d="M-2.2 -1.2 C-1 -3 1 -3 2.2 -1.2"/>`;
  // foglia vista di lato: una coppa larga con il bordo ondulato e le nervature
  const leaf = (cls, d, veins) => `<path class="${cls}" d="${d}"/><path class="vn" d="${veins}"/>`;
  const flower = `<svg viewBox="0 0 92 46">
    <g class="sw sw2"><path class="st" d="M30 46 C30.5 38 30 30 31 21"/>${bud(31, 21, .9)}</g>
    <g class="sw sw3"><path class="st" d="M68 46 C68 40 68.5 33 68 27"/>${bud(68, 27, .7)}</g>
    <g class="sw"><path class="st" d="M46 46 C46.5 36 45 26 46 16"/><g transform="translate(46 16)">${petals.map(petal).join('')}</g></g>
    ${leaf('lf', 'M3 33 C6 29.5 9 31.5 12 29.5 C15 27.5 18 31 21.5 29 C25 27 28 30.5 31 29.5 C34 28.5 36 31 38 33 C33 38.5 25 40 20.5 40 C13 40 6 38 3 33Z', 'M20.5 39 L9 31 M20.5 39 L16 29.5 M20.5 39 L22 29.3 M20.5 39 L29 29.8 M20.5 39 L35 31.5 M20.5 40 L20.5 46')}
    ${leaf('lf2', 'M52 31 C55 27 59 29.5 62.5 27 C66 24.5 69.5 28.5 73 26.5 C76.5 24.5 80 28 83 27.5 C86 27 88 29.5 89 31.5 C84 37.5 75 39 70 39 C62 39 55 36 52 31Z', 'M70 38 L57 29 M70 38 L64 27.3 M70 38 L71.5 27 M70 38 L79 27.5 M70 38 L86 30 M70 39 L70 46')}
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
