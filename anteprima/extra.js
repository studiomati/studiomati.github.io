// Luna con la fase reale + cursore a mirino. Condiviso da tutte le pagine.
{
  // Fase lunare: frazione del ciclo sinodico a partire da una luna nuova nota (6 gen 2000, 18:14 UTC)
  const SYN = 29.530588853;
  const f = (((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / SYN) % 1 + 1) % 1;
  const names = ['Luna nuova', 'Luna crescente', 'Primo quarto', 'Gibbosa crescente', 'Luna piena', 'Gibbosa calante', 'Ultimo quarto', 'Luna calante'];
  const name = names[Math.round(f * 8) % 8];
  const r = 6, c = 7, rx = (r * Math.abs(Math.cos(2 * Math.PI * f))).toFixed(2);
  const wax = f < .5, gib = (1 - Math.cos(2 * Math.PI * f)) / 2 > .5;
  const s1 = wax ? 1 : 0, s2 = wax ? (gib ? 1 : 0) : (gib ? 0 : 1);
  const lit = `M${c} ${c - r} A${r} ${r} 0 0 ${s1} ${c} ${c + r} A${rx} ${r} 0 0 ${s2} ${c} ${c - r}Z`;
  const svg = `<svg viewBox="0 0 14 14" width="14" height="14" role="img" aria-label="${name}"><title>${name}</title><circle cx="${c}" cy="${c}" r="${r}" fill="currentColor" stroke="currentColor" stroke-width=".8"/><path d="${lit}" style="fill:var(--bg)"/></svg>`;
  document.querySelectorAll('.moon').forEach(el => { el.innerHTML = svg; el.title = name; });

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
