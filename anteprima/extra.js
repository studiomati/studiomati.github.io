// Loto animato + cursore a mirino. Condiviso da tutte le pagine.
{
  // Loto disegnato a linee: si schiude e si richiude sul suo laghetto, accanto alla foglia
  const petals = [[-76, .62], [76, .62], [-50, .8], [50, .8], [-25, .93], [25, .93], [0, 1]];
  const petal = ([a, k]) => `<path class="p" style="--a:${a}deg;--s:${k};--d:-${(Math.abs(a) / 76 * .6).toFixed(2)}s" d="M0 0 C-5 -4 -4.6 -10.5 0 -15 C4.6 -10.5 5 -4 0 0Z"/>`;
  const flower = `<svg viewBox="-38 -19 76 38">
    <ellipse class="r" cx="4" cy="6" rx="30" ry="4.5"/><ellipse class="r r2" cx="4" cy="6" rx="30" ry="4.5"/>
    <path class="s w" d="M-36 9 C-30 8 -24 10 -18 9 M10 10 C16 9 22 11 30 10"/>
    <path class="pad" d="M-16 6 L-5.24 5.29 A11 3.4 0 1 0 -5.24 6.71 Z"/>
    <path class="s" d="M4 6 L4 2"/>
    <g transform="translate(4 2)">${petals.map(petal).join('')}<circle class="c" cx="0" cy="-1" r="1.2"/></g>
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
