// Loto disegnato a linea + cursore a mirino. Condiviso da tutte le pagine.
{
  // Loto disegnato a matita, solo linea: petali larghi a strati che si schiudono, il bocciolo sullo stelo, la foglia ondulata dietro
  const P = 'M0 0 C-6.5 -2.5 -7 -10 0 -16 C7 -10 6.5 -2.5 0 0Z M0 -2 C-.6 -6 -.6 -10 0 -13';
  // [angolo, misura] dal fondo al davanti: fila dietro, fila di mezzo, petali esterni aperti, petalo frontale
  const rows = [[-20, .78], [20, .78], [0, .85], [-46, .92], [46, .92], [-24, .98], [24, .98], [-82, .8], [82, .8]];
  const petal = ([a, k]) => `<path class="p" style="--a:${a}deg;--s:${k};--d:-${(Math.abs(a) / 82 * .8).toFixed(2)}s" d="${P}"/>`;
  const front = `<path class="p" style="--a:0deg;--s:.6;--d:0s" d="M0 0 C-9 0 -10 -8 -4 -11 C-2 -12 2 -12 4 -11 C10 -8 9 0 0 0Z"/>`;
  const pod = `<path class="p" style="--a:0deg;--s:1;--d:0s" d="M-3.2 -8.5 L3.2 -8.5 L2.4 -5.5 L-2.4 -5.5Z"/>`;
  const flower = `<svg viewBox="0 0 100 50">
    <path class="wv" d="M8 44 C6 39 10 36 8 32 C7 28 12 26 13 23 C15 20 19 22 22 19 C25 17 28 20 31 18"/>
    <path class="wv" d="M58 14 C62 12 64 16 68 14 C72 12 75 16 79 15 C83 14 84 19 88 20 C91 22 89 26 92 29 C94 32 91 35 93 39"/>
    <path class="ln" d="M40 50 C40.5 44 39.5 39 40 35"/>
    <g transform="translate(40 35) scale(1.3)">${rows.slice(0, 3).map(petal).join('')}${pod}${rows.slice(3).map(petal).join('')}${front}</g>
    <g class="sw sw2"><path class="ln" d="M68 50 C68 42 67 34 68.5 27"/>
      <g transform="translate(68.5 27) scale(.85)"><path d="M0 0 C-5 -3 -5.5 -11 1.5 -18 C5.5 -11 5 -3 0 0Z"/><path class="ln" d="M0 -6 C-1.5 -9 -.5 -13 1.5 -15"/><path d="M0 0 C-4 -1.5 -5 -5 -3.5 -8 C-2 -5 -1 -3 0 0Z"/><path d="M0 0 C4 -1.5 5 -5 3.8 -8.5 C2.2 -5 1 -3 0 0Z"/></g></g>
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
