// Loto animato + cursore a farfalla. Condiviso da tutte le pagine.
{
  // Un solo loto a linea che si chiude e si apre
  const P = 'M0 0 C-3.6 -3 -3.8 -10 0 -14 C3.8 -10 3.6 -3 0 0Z';
  // petali: esterni quasi distesi, poi quelli di mezzo, poi il cuore dritto
  const ring = [[-84, .7], [84, .7], [-64, .82], [64, .82], [-44, .92], [44, .92], [-26, 1], [26, 1], [-10, .95], [10, .95], [0, .85]];
  const flower = `<svg viewBox="0 0 60 36"><g transform="translate(30 33) scale(2)">${ring.map(([a, s], i) => `<path class="p" style="--a:${a}deg;--s:${s};--d:-${(i * .12).toFixed(2)}s" d="${P}"/>`).join('')}</g></svg>`;
  document.querySelectorAll('.fiore').forEach(el => { el.innerHTML = flower; });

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
