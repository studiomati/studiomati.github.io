// Luna con la fase reale + cursore a mirino. Condiviso da tutte le pagine.
{
  // Fase lunare: frazione del ciclo sinodico a partire da una luna nuova nota (6 gen 2000, 18:14 UTC)
  const SYN = 29.530588853;
  const f = (((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / SYN) % 1 + 1) % 1;
  const names = ['Luna nuova', 'Luna crescente', 'Primo quarto', 'Gibbosa crescente', 'Luna piena', 'Gibbosa calante', 'Ultimo quarto', 'Luna calante'];
  const idx = Math.round(f * 8) % 8;

  // Disegna la luna per una frazione del ciclo: disco in ombra + parte illuminata
  const moon = (ph, size, cls = '') => {
    const r = 6, c = 7, rx = (r * Math.abs(Math.cos(2 * Math.PI * ph))).toFixed(2);
    const wax = ph < .5, gib = (1 - Math.cos(2 * Math.PI * ph)) / 2 > .5;
    const s1 = wax ? 1 : 0, s2 = wax ? (gib ? 1 : 0) : (gib ? 0 : 1);
    const lit = ph < .005 || ph > .995 ? '' : `<path d="M${c} ${c - r} A${r} ${r} 0 0 ${s1} ${c} ${c + r} A${rx} ${r} 0 0 ${s2} ${c} ${c - r}Z" style="fill:var(--lit)"/>`;
    return `<svg class="${cls}" viewBox="0 0 14 14" width="${size}" height="${size}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" style="fill:var(--shade)"/>${lit}<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="currentColor" stroke-width=".6"/></svg>`;
  };

  const ph = document.getElementById('phases'), txt = document.getElementById('lunaTxt');
  if (ph && txt) {
    // Le 8 fasi del ciclo; quella di oggi è grande e piena, le altre in trasparenza
    ph.innerHTML = names.map((n, i) => i === idx ? moon(f, 22, 'now') : moon(i / 8, 13)).join('');
    const illum = Math.round((1 - Math.cos(2 * Math.PI * f)) / 2 * 100);
    const toFull = Math.round(((.5 - f + 1) % 1) * SYN), toNew = Math.round((1 - f) * SYN);
    const next = toFull <= toNew ? (toFull ? `piena tra ${toFull} ${toFull === 1 ? 'giorno' : 'giorni'}` : 'piena oggi') : (toNew ? `nuova tra ${toNew} ${toNew === 1 ? 'giorno' : 'giorni'}` : 'nuova oggi');
    txt.innerHTML = `<b>${names[idx]}</b> · ${illum}% · ${next}`;
    document.getElementById('luna').setAttribute('aria-label', `Fase lunare di oggi: ${names[idx]}, illuminata al ${illum}%, ${next}`);
  }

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
