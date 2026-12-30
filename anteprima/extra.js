// Loto animato + cursore a farfalla. Condiviso da tutte le pagine.
{
  // Un solo loto a linea che si chiude e si apre
  const P = 'M0 0 C-3.6 -3 -3.8 -10 0 -14 C3.8 -10 3.6 -3 0 0Z';
  // petali: esterni quasi distesi, poi quelli di mezzo, poi il cuore dritto
  const ring = [[-84, .7], [84, .7], [-64, .82], [64, .82], [-44, .92], [44, .92], [-26, 1], [26, 1], [-10, .95], [10, .95], [0, .85]];
  const flower = `<svg viewBox="0 0 60 36"><g transform="translate(30 33) scale(2)">${ring.map(([a, s], i) => `<path class="p" style="--a:${a}deg;--s:${s};--d:-${(i * .12).toFixed(2)}s" d="${P}"/>`).join('')}</g></svg>`;
  document.querySelectorAll('.fiore').forEach(el => { el.innerHTML = flower; });

  // Cursore a forma di luna, sempre visibile: solo con mouse, e non se l'utente preferisce meno movimento
  if (matchMedia('(pointer:fine)').matches) {
    const cur = document.createElement('div');
    cur.className = 'finder';
    cur.innerHTML = '<svg viewBox="0 0 44 36" aria-hidden="true"><g class="luna"><path d="M25 5.5 A12.5 12.5 0 1 0 25 30.5 A15 15 0 0 1 25 5.5Z"/></g></svg><span></span>';
    document.body.append(cur);
    document.documentElement.classList.add('bf');
    let x = 0, y = 0, raf = 0;
    // la luna diventa nera sul chiaro e bianca sullo scuro: guarda quanto è luminoso il punto sotto di lei
    const pth = cur.querySelector('path'), cache = new WeakMap(), N = 24;
    const lumRGB = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    const lumImg = (img, px, py) => {
      if (!img.complete || !img.naturalWidth) return null;
      let d = cache.get(img);
      if (d === undefined) {
        try { const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true });
          g.drawImage(img, 0, 0, N, N); d = g.getImageData(0, 0, N, N).data; } catch { d = null; }
        cache.set(img, d);
      }
      if (!d) return null;
      const r = img.getBoundingClientRect(), nw = img.naturalWidth, nh = img.naturalHeight;
      const cs = getComputedStyle(img), fit = cs.objectFit;
      let sc = fit === 'cover' ? Math.max(r.width / nw, r.height / nh) : fit === 'contain' ? Math.min(r.width / nw, r.height / nh) : null;
      let ix, iy;
      if (sc) { const op = cs.objectPosition.split(' ').map(v => parseFloat(v) / 100); const ox = (r.width - nw * sc) * (isNaN(op[0]) ? .5 : op[0]), oy = (r.height - nh * sc) * (isNaN(op[1]) ? .5 : op[1]);
        ix = (px - r.left - ox) / (nw * sc); iy = (py - r.top - oy) / (nh * sc); }
      else { ix = (px - r.left) / r.width; iy = (py - r.top) / r.height; }
      let s = 0, n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const cx = Math.floor(ix * N) + dx, cy = Math.floor(iy * N) + dy;
        if (cx < 0 || cy < 0 || cx >= N || cy >= N) continue;
        const k = (cy * N + cx) * 4; s += lumRGB(d[k], d[k + 1], d[k + 2]); n++;
      }
      return n ? s / n : null;
    };
    const lumBg = el => {
      for (; el && el.nodeType === 1; el = el.parentElement) {
        const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
        if (m && (m[3] === undefined || +m[3] > .5)) return lumRGB(+m[0], +m[1], +m[2]);
      }
      return 1;
    };
    const tinta = () => {
      const el = document.elementFromPoint(x, y);
      let l = null;
      if (el) { const img = el.tagName === 'IMG' ? el : el.closest('a,figure,div,button') && el.closest('a,figure,div,button').querySelector(':scope > img');
        if (img) { const r = img.getBoundingClientRect(); if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) l = lumImg(img, x, y); } }
      if (l === null) l = lumBg(el);
      const c = l > .5 ? '#111' : '#fff';
      pth.style.fill = c; pth.style.stroke = c;
    };
    const move = () => { cur.style.transform = `translate(${x}px,${y}px)`; tinta(); raf = 0; };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(move); }, { passive: true });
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
