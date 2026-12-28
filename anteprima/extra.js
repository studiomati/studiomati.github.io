// Branco di cavalli + cursore a farfalla. Condiviso da tutte le pagine.
{
  // Branco di cavalli a linea che corrono liberi (al posto del loto)
  const leg = (cls, x, y, k) => `<g class="lg ${cls}" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y} L${x + .3} ${y + 4.8}"/><g class="lw" style="transform-origin:${x + .3}px ${y + 4.8}px"><path d="M${x + .3} ${y + 4.8} L${x + k} ${y + 9.6} l.9 .1"/></g></g>`;
  const horse = `
    <g class="far">${leg('hf', 21.6, 11.6, .1)}${leg('hh', 11.2, 11.2, -.2)}</g>
    <path class="tail" d="M9.2 9 C6.5 8 4.4 8.8 1.2 7.4 C3.2 9.8 5.8 10.4 8.8 10.4"/>
    <path d="M9.2 9 C12 7.4 18 7.4 22.4 8 C24 8.8 24.6 10.8 23.2 12.2 C19.4 13.2 14.6 13.2 11.6 12.6 C9 12.2 8 10.4 9.2 9Z"/>
    <path d="M22.2 8 C24.4 6.4 26.6 4.8 28.4 3.6 C30 4.2 31.8 5.6 33.2 6.8 C33.5 7.4 33 7.9 32.3 7.8 L29.9 7.1 C28.2 8.4 26.2 9.8 23.8 11.2"/>
    <path d="M28.2 3.7 L28.5 2.2 L29.2 3.8"/>
    <path class="mane" d="M28 3.7 C26 3.4 24.4 4.6 22.6 5.8 M27 4.5 C25.2 4.8 23.8 5.9 22.4 7.1"/>
    <g class="near">${leg('hf', 22.2, 11.8, -.1)}${leg('hh', 10.6, 11.6, .2)}</g>`;
  // [x di partenza nascosto, scala, y, durata attraversata, ritardo, ritmo galoppo]
  const herdData = [[0, .9, 6, 9, 0, .52], [0, .7, 13, 11, -4.2, .48], [0, .8, 4, 10, -7.1, .55]];
  const herdSvg = `<svg class="branco" viewBox="0 0 150 38" aria-hidden="true">${herdData.map(([, s, y, t, d, g], i) =>
    `<g class="run" style="--t:${t}s;--d:${d}s"><g transform="translate(0 ${y}) scale(${s})"><g class="bob" style="--g:${g}s;--o:-${(i * .17).toFixed(2)}s">${horse}</g></g></g>`).join('')}</svg>`;
  const css = document.createElement('style');
  css.textContent = `
    .fiore .branco{width:200px;height:50px;margin:-6px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)}
    .brand .fiore .branco{width:84px;height:22px;vertical-align:-4px}
    .branco path{fill:none;stroke:currentColor;stroke-width:.8;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
    .branco .far{opacity:.55}
    .branco .run{animation:corsa var(--t) linear infinite;animation-delay:var(--d)}
    .branco .bob{animation:bob var(--g) ease-in-out infinite;animation-delay:var(--o)}
    .branco .lg,.branco .lw,.branco .tail,.branco .mane{transform-box:view-box}
    .branco .lg{animation:var(--n) var(--g) linear infinite;animation-delay:inherit}
    .branco .hf{--n:front}.branco .hh{--n:hind}
    .branco .far .lg{animation-delay:calc(var(--o) - .06s)}
    .branco .near .lg{animation-delay:var(--o)}
    .branco .lw{animation:inherit;animation-name:knee}
    .branco .hh .lw{animation-name:hock}
    .branco .tail{transform-origin:9px 9.6px;animation:wave var(--g) ease-in-out infinite;animation-delay:var(--o)}
    .branco .mane{transform-origin:28px 3.7px;animation:wave var(--g) ease-in-out infinite;animation-delay:var(--o)}
    @keyframes corsa{from{transform:translateX(-40px)}to{transform:translateX(160px)}}
    @keyframes bob{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-1.6px) rotate(-3deg)}65%{transform:translateY(.4px) rotate(2deg)}}
    @keyframes front{0%{transform:rotate(-48deg)}45%{transform:rotate(34deg)}100%{transform:rotate(-48deg)}}
    @keyframes hind{0%{transform:rotate(38deg)}50%{transform:rotate(-34deg)}100%{transform:rotate(38deg)}}
    @keyframes knee{0%{transform:rotate(-8deg)}45%{transform:rotate(0)}70%{transform:rotate(95deg)}100%{transform:rotate(-8deg)}}
    @keyframes hock{0%{transform:rotate(0)}25%{transform:rotate(-70deg)}50%{transform:rotate(-10deg)}100%{transform:rotate(0)}}
    @keyframes wave{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(8deg)}}
    @media(prefers-reduced-motion:reduce){.branco *{animation:none!important}.branco .run:nth-child(1){transform:translateX(30px)}.branco .run:nth-child(2){transform:translateX(70px)}.branco .run:nth-child(3){transform:translateX(100px)}}`;
  document.head.append(css);
  document.querySelectorAll('.fiore').forEach(el => { el.innerHTML = herdSvg; });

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
