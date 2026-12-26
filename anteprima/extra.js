// Fiore animato + cursore a mirino. Condiviso da tutte le pagine.
{
  // Fiore disegnato a linee che si schiude e si richiude lentamente
  const petals = [-64, -42, -21, 64, 42, 21, 0];
  const petal = a => `<path class="p" style="--a:${a}deg;--d:-${(Math.abs(a) / 64 * .5).toFixed(2)}s" d="M0 0 C-4.5 -4 -4.5 -11 0 -14.5 C4.5 -11 4.5 -4 0 0Z"/>`;
  const flower = `<svg viewBox="-20 -20 40 40"><path class="s" d="M0 0 C0.5 6 -1 12 0.5 19"/><path class="s" d="M0.2 11 C3 8.5 7 8.5 9 10 C6.5 12.5 3 12.8 0.2 11Z"/>${petals.map(petal).join('')}<circle class="c" cx="0" cy="-0.5" r="1.3"/></svg>`;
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
