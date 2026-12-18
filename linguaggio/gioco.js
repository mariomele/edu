/* Parole Storte / Twisted Words: motore comune. I testi stanno in T, dentro index.html (IT) e en/index.html (EN). */
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('main'), KEY = 'parole2', Q = ['var(--pomo)', 'var(--mare)', 'var(--rosa)', 'var(--prato)'];
const S = Array(12).fill(0);
let giro = 0; // cambia a ogni pagina: i passi della pagina vecchia si fermano da soli
try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) S.forEach((_, i) => S[i] = Math.min(3, Math.max(0, v[i] | 0))) } catch {}
const salva = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch {} };
const mescola = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
const testo = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
// un numero che corre fino al valore nuovo invece di saltarci
const conta = (e, a) => { const da = +e.textContent || 0, t0 = performance.now(), f = now => { const k = Math.min(1, (now - t0) / 1000); e.textContent = Math.round(da + (a - da) * (1 - (1 - k) ** 3)); if (k < 1 && e.isConnected) requestAnimationFrame(f) }; requestAnimationFrame(f) };

/* ---------- disegni ---------- */
const svg = (vb, x, c = '') => `<svg viewBox="${vb}" class="${c}" aria-hidden="true">${x}</svg>`;
const stella = s => svg('0 0 24 24', `<path class="stl ${s ? 's' : ''}" d="M12 1.5l3.2 6.7 7.3.9-5.4 5 1.4 7.3L12 17.8l-6.5 3.6 1.4-7.3-5.4-5 7.3-.9z"/>`);
const tre = n => [0, 1, 2].map(k => stella(k < n)).join('');
const coco = (m = '') => svg('0 0 120 130', `<path d="M38 96q-14 18-10 32l16-12 8 14 8-28z" fill="#ff7a59"/><path d="M26 62q0-46 38-46t38 44q0 46-40 48Q26 108 26 62z" fill="#17a566"/><path d="M34 74q-20 4-22 28 22 8 38-14z" fill="#0f7a4f"/><path d="M50 18q-8-14-2-17 8 2 12 14 2-12 10-12 4 6-4 16z" fill="#ffd23f"/><path d="M52 46q-4-18 18-22 24 0 28 24 0 22-22 26-20-2-24-28z" fill="#fff8e6"/>${m === 'su'
  ? '<path d="M62 48q5-8 11 0M82 48q5-8 10 0" fill="none" stroke="#1f1a5e" stroke-width="5" stroke-linecap="round"/>'
  : '<circle cx="68" cy="46" r="6.5" fill="#1f1a5e"/><circle cx="88" cy="46" r="6.5" fill="#1f1a5e"/><circle cx="70" cy="44" r="2" fill="#fff"/><circle cx="90" cy="44" r="2" fill="#fff"/>'}<path d="M72 58q12-8 22 2-2 14-11 18-10-6-11-20z" fill="#ff8a00"/><path d="M74 66q8 5 18 2" fill="none" stroke="#1f1a5e" stroke-width="3" stroke-linecap="round"/><path d="M54 108v12M68 107v13" stroke="#ff8a00" stroke-width="6" stroke-linecap="round"/>`);
const ROT = [-13, 9, -7, 14, -10, 8, 11, -14, 7, -9, 13, -8];
const casa = (i, l) => { // una casa-lettera: la lettera è la facciata, il tetto cambia
  const tetti = ['M4 46L50 8l46 38z', 'M4 46Q50-4 96 46z', 'M4 46V20l23 14V16l23 14V14l23 16V18l23 28z'], h = [0, 14, 5][i * 7 % 3];
  return `<g class="c" style="--r:${ROT[i]}deg"><path d="${tetti[i % 3]}" transform="translate(0 ${h})" fill="#1f1a5e"/><rect x="10" y="${44 + h}" width="80" height="${106 - h}" rx="6" fill="${Q[i / 3 | 0]}"/><text x="50" y="${118 + h / 2}" text-anchor="middle" font-family="Bagel Fat One,Arial Rounded MT Bold,sans-serif" font-size="80" fill="#1f1a5e">${l}</text><path d="M42 150v-14a8 8 0 0 1 16 0v14z" fill="#1f1a5e"/><circle cx="54" cy="142" r="1.8" fill="#ffd23f"/></g>`;
};
const omino = i => {
  const c = ['#1f1a5e', '#d62f0c', '#0f7a4f', '#7a3fd0', '#a34700'][i % 5];
  return svg('0 0 20 22', `<path d="M3 21q0-11 7-11t7 11z" fill="${c}"/><circle cx="10" cy="6" r="5" fill="${['#f7cfa4', '#c98a55', '#8a5a35'][i % 3]}"/><path d="M5 5q1-5 5-5t5 5q-5-3-10 0z" fill="${c}"/>`);
};
const auto = c => `<path d="M8 44q0-14 14-16l14-18h42l16 20q16 2 16 16v14H8z" fill="${c}"/><path d="M42 16h16v14H32zM64 16h11l11 14H64z" fill="#dff3ff"/><circle cx="32" cy="61" r="11" fill="#1f1a5e"/><circle cx="88" cy="61" r="11" fill="#1f1a5e"/><circle cx="32" cy="61" r="4" fill="#fff8e6"/><circle cx="88" cy="61" r="4" fill="#fff8e6"/><rect x="102" y="38" width="9" height="9" rx="3" fill="#ffd23f"/>`;
const ele = (c, st) => `<svg viewBox="0 0 120 100" class="ele" style="${st}" aria-hidden="true"><path d="M22 56q-2-34 36-36 30 0 38 22 14 4 14 24 0 18-10 18-6 0-6-8 4 0 4-8 0-6-5-7-3 10-9 12v19H70V76H48v16H32V76q-9-6-10-20z" fill="${c}"/><path d="M62 30q-16 6-12 26 8 10 20 2 6-14-8-28z" fill="#1f1a5e" opacity=".22"/><circle cx="84" cy="44" r="4" fill="#1f1a5e"/><path d="M23 52q-9 4-8 14" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/></svg>`;
const COSE = {
  mela: '<path d="M32 18q-20-8-22 14 2 24 16 26 6-3 12 0 14-2 16-26-2-22-22-14z" fill="#d62f0c"/><path d="M32 18q0-8 6-12" stroke="#7a4a1c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 10q8-7 14-1-7 6-14 1z" fill="#17a566"/>',
  biscotto: '<circle cx="32" cy="34" r="24" fill="#d9954a"/><g fill="#5a2d12"><circle cx="24" cy="26" r="4"/><circle cx="40" cy="28" r="4"/><circle cx="30" cy="42" r="4"/><circle cx="44" cy="42" r="3"/><circle cx="17" cy="38" r="3"/></g>',
  matita: '<path d="M14 44L42 12l10 9-28 32-13 4z" fill="#ffb300"/><path d="M42 12l4-4q8 0 10 9l-4 4z" fill="#ff7a59"/><path d="M14 44l10 9-13 4z" fill="#f7cfa4"/>',
  palla: '<circle cx="32" cy="33" r="25" fill="#2f7de0"/><path d="M10 24q22 14 44 0M10 43q22-14 44 0" stroke="#fff8e6" stroke-width="5" fill="none"/>',
  cappello: '<path d="M14 42q0-26 18-26t18 26z" fill="#7a3fd0"/><rect x="4" y="40" width="56" height="9" rx="4.5" fill="#5a27a8"/><circle cx="32" cy="14" r="5" fill="#ffd23f"/>',
  libro: '<path d="M6 16q14-6 26 2 12-8 26-2v36q-14-6-26 2-12-8-26-2z" fill="#0f7a4f"/><path d="M32 18v36" stroke="#fff8e6" stroke-width="3"/><path d="M13 26q7-2 13 1M13 35q7-2 13 1M38 27q6-3 13-1M38 36q6-3 13-1" stroke="#fff8e6" stroke-width="3" fill="none" stroke-linecap="round"/>',
  soldi: '<circle cx="32" cy="32" r="26" fill="#ffb300"/><circle cx="32" cy="32" r="19" fill="none" stroke="#1f1a5e" stroke-width="3"/><path d="M41 24q-6-6-13-1-6 9 0 18 7 5 13-1M20 29h15M20 36h14" stroke="#1f1a5e" stroke-width="4" fill="none" stroke-linecap="round"/>',
  guerra: '<path d="M32 4l24 8v18q0 20-24 30Q8 50 8 30V12z" fill="#d62f0c"/><path d="M32 12v40M16 28h32" stroke="#fff8e6" stroke-width="6"/>',
  strada: '<path d="M4 60L24 8h16l20 52z" fill="#1f1a5e"/><path d="M32 12v8M32 28v9M32 45v11" stroke="#ffd23f" stroke-width="4"/>',
  sole: '<circle cx="32" cy="32" r="14" fill="#ff8a00"/><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6" stroke="#ff8a00" stroke-width="5" stroke-linecap="round"/>'
};
const cosa = k => svg('0 0 64 64', COSE[k]);
const CRESCE = ['<path d="M40 16C54 16 64 40 64 56Q64 80 40 80T16 56C16 40 26 16 40 16z" fill="#fff" stroke="#1f1a5e" stroke-width="4"/>',
  '<path d="M18 62l8-7 7 7 7-7 7 7 7-7 8 7q0 22-22 22T18 62z" fill="#fff" stroke="#1f1a5e" stroke-width="4" stroke-linejoin="round"/><path d="M24 54q0-20 16-20t16 20l-8-4-8 7-7-7z" fill="#ffb300"/><circle cx="35" cy="44" r="3" fill="#1f1a5e"/><circle cx="46" cy="44" r="3" fill="#1f1a5e"/><path d="M37 49h7l-3 5z" fill="#d62f0c"/>',
  '<path d="M18 58q0-18 18-18 2-14 14-14t13 13q0 9-5 13 0 24-20 24-20 0-20-18z" fill="#ffb300"/><circle cx="52" cy="37" r="3" fill="#1f1a5e"/><path d="M62 38l9 4-9 4z" fill="#d62f0c"/><path d="M34 76v10M44 76v10" stroke="#d62f0c" stroke-width="4"/>',
  '<path d="M6 40q10 12 26 8 8-4 10-22 2-10 12-10t12 12q0 8-4 12 2 34-26 36Q10 78 6 40z" fill="#a3582b"/><path d="M46 18q0-10 6-9 2-6 7-1 6 0 3 9z" fill="#d62f0c"/><circle cx="57" cy="27" r="3" fill="#fff"/><path d="M66 27l10 4-10 5z" fill="#ffb300"/><path d="M62 36q6 4 1 9-5-3-1-9z" fill="#d62f0c"/><path d="M30 75v12M42 74v13" stroke="#ffb300" stroke-width="4"/>'].map(x => svg('0 0 80 92', x));
const STRADA = svg('0 0 560 340', `<rect width="560" height="340" fill="#bfe6ff"/><rect y="250" width="560" height="90" fill="#8b86b8"/><path d="M0 296h560" stroke="#fff8e6" stroke-width="6" stroke-dasharray="34 24"/><rect x="26" y="70" width="170" height="180" fill="#ff9ecb"/><path d="M12 74L111 14l99 60z" fill="#1f1a5e"/><rect x="50" y="104" width="44" height="46" fill="#fff8e6"/><rect x="130" y="104" width="44" height="46" fill="#fff8e6"/><path d="M90 250v-62h42v62z" fill="#a3582b"/><rect x="470" y="150" width="16" height="100" fill="#7a4a1c"/><circle cx="478" cy="112" r="58" fill="#17a566"/><g transform="translate(228 176) scale(1.5)">${auto('#0f7a4f')}</g><g transform="translate(414 178)"><circle cx="18" cy="12" r="12" fill="#c98a55"/><path d="M4 12Q4-4 18-4t14 16Q18 2 4 12z" fill="#5a2d12"/><path d="M4 76l6-50h18l6 50z" fill="#d62f0c"/><path d="M12 76v24M25 76v24" stroke="#1f1a5e" stroke-width="7"/></g><g transform="translate(120 262)" fill="#7a4a1c"><path d="M8 18h44v22h-8V30H18v10h-8z"/><path d="M46 6h16l8 8v8H46z"/><path d="M8 20L0 6" stroke="#7a4a1c" stroke-width="6"/><circle cx="60" cy="13" r="2" fill="#fff"/></g>`, 'quadro');
const ballo = b => svg('0 0 400 190', `<rect width="400" height="190" fill="${b ? '#ffe9a8' : '#e6dcd0'}"/><path d="M0 160h400v30H0z" fill="${b ? '#ff9ecb' : '#8b86b8'}"/>${[0, 1].map(k => `<g transform="translate(${k ? 336 : 64} 34)${k ? ' scale(-1 1)' : ''} rotate(${b ? -12 : 5} 60 120)">${coco(b ? 'su' : '').replace('<svg', '<svg width="120" height="130"')}${b ? '' : '<path d="M42 30q4-30 32-30t32 30z" fill="#1f1a5e"/><path d="M112 34l26 8v22q0 18-26 28-12-8-14-18z" fill="#d62f0c" stroke="#1f1a5e" stroke-width="4"/>'}</g>`).join('')}${b ? '<path d="M190 40v34a9 8 0 1 1-6-7V34l24-6v36a9 8 0 1 1-6-7V40z" fill="#1f1a5e"/>' : '<path d="M200 30l6 18 18-8-9 17 17 10-20 2 2 19-14-13-14 13 2-19-20-2 17-10-9-17 18 8z" fill="#ff8a00"/>'}`, 'quadro');
const fila = k => svg('0 0 400 170', `<rect width="400" height="170" fill="#fff8e6"/><rect y="146" width="400" height="24" fill="#8b86b8"/><g transform="translate(250 46)"><rect width="120" height="100" rx="8" fill="#6ec6ff"/><rect x="-6" y="-12" width="132" height="18" rx="6" fill="#1f1a5e"/><rect x="14" y="24" width="36" height="20" rx="4" fill="#3ddc97"/><circle cx="72" cy="34" r="6" fill="#ffd23f"/><circle cx="92" cy="34" r="6" fill="#d62f0c"/><path d="M10 66h100v10H10z" fill="#fff"/></g>${[0, 1].map(j => omino(j ? k + 1 : 0).replace('<svg', `<svg x="${j ? 50 : 150}" y="50" width="88" height="97"`)).join('')}`, 'quadro');
const FILM = `<svg viewBox="0 0 560 240" class="quadro" aria-hidden="true"><rect width="560" height="240" fill="#bfe6ff"/><path d="M0 120q90-60 180 0 110-70 210 0 90-50 170 0v60H0z" fill="#3ddc97"/><rect y="160" width="560" height="80" fill="#8b86b8"/><path d="M0 200h560" stroke="#fff8e6" stroke-width="6" stroke-dasharray="34 24"/><g id="a1"><g transform="translate(0 116) scale(1.2)">${auto('#d62f0c')}</g></g><g id="a2"><g transform="translate(560 116) scale(-1.2 1.2)">${auto('#2f7de0')}</g></g><path id="boom" d="M280 60l14 34 36-14-16 34 34 18-38 6 4 38-34-24-34 24 4-38-38-6 34-18-16-34 36 14z" fill="#ffd23f" opacity="0" style="transform-box:fill-box;transform-origin:center"/></svg>`;

/* ---------- i passi: ognuno riempie #sc e aspetta un tocco ---------- */
const metti = h => { const s = $('#sc'); s.innerHTML = h; s.focus({ preventScroll: true }); scrollTo(0, 0); return s };
const tocco = sel => { const g = giro; return new Promise(r => $$(sel).forEach(b => b.addEventListener('click', () => g === giro && r(b)))) };
const aspetta = ms => { const g = giro; return new Promise(r => setTimeout(() => g === giro && r(), ms)) };
const avanti = (t = T.ui.avanti) => `<button class="btn" id="av">${t}</button>`;
const dice = (t, m) => `<div class="dice ${m || ''}">${coco(m)}<p>${t}</p></div>`;
const di = async (t, b, m) => { metti(dice(t, m) + avanti(b)); await tocco('#av') };
const scelte = (a, c = 'col') => `<div class="${c}">${a.map((x, i) => `<button class="sc" data-i="${i}">${x}</button>`).join('')}</div>`;
const scelta = async () => +(await tocco('.sc')).dataset.i;
const timer = s => `<div class="timer"><i style="--t:${s}s;animation-duration:${s}s"></i></div>`;
// le stelle della tappa: volano dal centro dello schermo alla testa appena le guadagni
let vinte = 0;
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const guadagna = (k = 1) => {
  for (let j = 0; k > 0 && vinte < 3; k--, j++) {
    const dest = $$('.passi svg')[vinte++], fatto = () => { dest.querySelector('.stl').classList.add('s'); dest.animate([{ transform: 'scale(1.9)' }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.3,1.6,.5,1)' }) };
    if (calmo.matches) { fatto(); continue }
    const r = dest.getBoundingClientRect(), d = document.createElement('div'), x = innerWidth / 2 - 40, y = innerHeight * .42 - 40;
    d.className = 'vola'; d.innerHTML = stella(1); document.body.append(d);
    d.animate([{ transform: `translate(${x}px,${y}px) scale(.2) rotate(-90deg)`, opacity: 0 }, { transform: `translate(${x}px,${y}px) scale(1.2)`, opacity: 1, offset: .35 }, { transform: `translate(${x}px,${y}px) scale(1)`, offset: .55 }, { transform: `translate(${r.left + r.width / 2 - 40}px,${r.top + r.height / 2 - 40}px) scale(.3) rotate(180deg)` }], { duration: 1100, delay: j * 260, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' }).onfinish = () => { d.remove(); dest.isConnected && fatto() };
  }
  $('.passi')?.setAttribute('aria-label', vinte + ' / 3');
};
// una fila di domande con risposta giusta: mostra subito quella buona, conta le giuste
async function serie(lista, disegna) {
  let giuste = 0;
  for (const [k, x] of lista.entries()) {
    metti(`<p class="cento">${k + 1} / ${lista.length}</p>` + disegna(x[0]));
    const b = await tocco('.sc'), ok = +b.dataset.i === x[1], tutti = $$('.sc');
    giuste += ok; b.classList.add('via'); tutti[x[1]].classList.remove('via'); tutti[x[1]].classList.add('si'); tutti.forEach(e => e.disabled = true);
    await aspetta(ok ? 600 : 1500);
  }
  return giuste;
}

/* la piazza: cento omini che corrono da una parte all'altra */
function cento(el) {
  el.innerHTML = Array.from({ length: 100 }, (_, i) => `<span class="pt">${omino(i * 7 + (i / 9 | 0))}</span>`).join('');
  const p = $$('.pt', el);
  let ora = 0, fermo;
  const va = (n, corre = true) => {
    ora = n;
    const W = el.clientWidth, H = el.clientHeight, L = p[0].offsetWidth, A = p[0].offsetHeight, m = 12, larga = W / 2 - m * 1.6, col = Math.max(5, Math.floor(larga / (L + 3))), dx = (larga - L) / (col - 1), dy = Math.min(A * 1.1, (H - m * 2 - A) / (Math.ceil(100 / col) - 1));
    p.forEach((e, i) => {
      const destra = i < n, k = destra ? i : 99 - i, r = k / col | 0, x = m + Math.max(0, Math.min(larga - L, k % col * dx + (r % 2 ? dx / 3 : -dx / 6) + i * 53 % 7 - 3));
      e.style.transform = `translate(${(destra ? W - L - x : x).toFixed(1)}px,${(H - m - A - r * dy - i * 31 % 5).toFixed(1)}px)`;
      e.style.zIndex = 99 - r;
      e.style.transitionDelay = corre ? i * 37 % 40 * 9 + 'ms' : '0ms';
    });
    if (corre) { el.classList.add('corre'); clearTimeout(fermo); fermo = setTimeout(() => el.classList.remove('corre'), 1400) }
  };
  new ResizeObserver(() => el.isConnected && va(ora, false)).observe(el);
  return va;
}
async function piazza(p) {
  const u = T.ui, frase = w => p.frase.replace('[]', w), base = p.pa;
  metti(`<p class="frase">${frase(`<button class="leva" id="leva">${p.a}</button>`)}</p><div class="piazza" id="pz"></div><div class="lati"><div><b id="ns"></b><span id="ls">${p.sx}</span></div><div><b id="nd"></b><span id="ld">${p.dx}</span></div></div><p class="nota" id="nt">${p.prima}</p><div class="righe" id="cm"><button class="btn" id="av">${p.bottone || u.cambia}</button></div>`);
  const va = cento($('#pz')), num = (n, subito) => [[$('#nd'), n], [$('#ns'), 100 - n]].forEach(([e, a]) => subito ? e.textContent = a : conta(e, a)), nota = h => $('#nt').innerHTML = h;
  va(base); num(base, 1);
  await tocco('#av,#leva');
  $('.frase').innerHTML = frase(`<span class="leva gira">${p.b}</span>`); nota(p.chiedi);
  $('#cm').innerHTML = `<input type="range" min="0" max="100" value="${base}" id="sl" aria-label="${p.dx}">${avanti(u.via)}`;
  const sl = $('#sl'); $('#pz').classList.add('mano'); sl.focus({ preventScroll: true });
  sl.oninput = () => { va(+sl.value, false); num(+sl.value, 1) };
  await tocco('#av');
  const detto = +sl.value, bene = Math.abs(detto - p.pb) <= 8;
  $('#pz').classList.remove('mano'); va(p.pb); num(p.pb);
  $('#cm').style.visibility = 'hidden'; nota('&nbsp;'); await aspetta(1300); $('#cm').style.visibility = '';
  nota(testo(bene ? u.preso : u.quasi, { v: p.pb, t: detto }) + ' ' + p.dopo); $('#cm').innerHTML = avanti();
  if (bene) guadagna();
  await tocco('#av');
  if (p.poi) {
    if (p.poi.frase) $('.frase').innerHTML = p.poi.frase;
    if (p.poi.sx) { $('#ls').textContent = p.poi.sx; $('#ld').textContent = p.poi.dx }
    va(p.poi.n); num(p.poi.n); nota(p.poi.t); $('#cm').innerHTML = avanti(); await tocco('#av');
  }
  return bene;
}
/* una frase con una parola storta, scritta [storta|dritta], con _ al posto degli spazi. Senza parentesi quadre la frase è già dritta. */
async function parola(f, o = {}) {
  const u = T.ui, m = f.match(/\[([^|]+)\|([^\]]+)\]/), g = giro;
  const pezzi = f.match(/\[[^\]]+\]\S*|\S+/g).map(x => { const k = x.match(/^\[([^|]+)\|[^\]]+\](.*)$/); return k ? `<button class="pz" data-s>${k[1].replace(/_/g, ' ')}</button>${k[2]}` : `<button class="pz">${x}</button>` });
  metti(`${o.capo || dice(u.trova)}<div class="giornale">${o.testata ? `<b>${o.testata}</b>` : ''}<p class="tit">${pezzi.join(' ')}</p></div><p class="nota" id="nt" aria-live="polite">${o.prova ? u.toccaT : u.tocca}</p><div class="righe" id="cm">${o.prova ? `<button class="btn due" id="dr">${u.dritta}</button>` : ''}</div>`);
  let errori = 0;
  const bene = await new Promise(r => {
    const fine = v => g === giro && r(v);
    $$('.pz').forEach(b => b.onclick = () => {
      if ('s' in b.dataset) return fine(!errori);
      if (o.prova) return fine(false);
      b.classList.add('ha'); b.disabled = true; errori++;
      $('#nt').textContent = o.tip; if (errori > 1) $('[data-s]').classList.add('st'); // dopo due errori la parola si mostra: non si resta bloccati
    });
    if (o.prova) $('#dr').onclick = () => fine(!m);
  });
  $$('.pz').forEach(b => { b.disabled = true; b.classList.remove('st') });
  if (m) { const b = $('[data-s]'); b.classList.add('st'); await aspetta(600); b.textContent = m[2].replace(/_/g, ' '); b.className = 'pz dr' }
  if (bene && !o.prova) guadagna();
  $('#nt').innerHTML = (o.prova ? (bene ? u.giusto : u.sbagliato) + ' ' : '') + o.fine; $('#cm').innerHTML = avanti();
  await tocco('#av');
  return bene;
}

/* ---------- le dodici prove: restituiscono la stella guadagnata, dove la prova la dà ---------- */
const PROVE = [
  async t => { // lo scontro
    await di(t.via, T.ui.guarda);
    metti(FILM + `<p class="nota">${t.film}</p>`);
    const o = { duration: 1500, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'both', delay: 500 };
    $('#a1').animate([{ transform: 'translateX(-150px)' }, { transform: 'translateX(148px)' }], o);
    $('#a2').animate([{ transform: 'translateX(150px)' }, { transform: 'translateX(-148px)' }], o);
    $('#boom').animate([{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.25)', offset: .12 }, { opacity: 1, transform: 'scale(1)', offset: .7 }, { opacity: 0, transform: 'scale(1.1)' }], { duration: 800, delay: 1950 });
    if (!calmo.matches) $('#sc .quadro').animate([{ transform: 'none' }, { transform: 'translate(-12px,5px) rotate(-1.5deg)' }, { transform: 'translate(10px,-5px) rotate(1deg)' }, { transform: 'translate(-6px,3px)' }, { transform: 'none' }], { duration: 420, delay: 1950 });
    await aspetta(3400);
    metti(`<p class="q">${t.q1}</p><p class="num"><span id="nu">50</span> ${t.unita}</p><input type="range" id="sl" min="10" max="150" value="50" step="5" aria-label="${t.unita}">${avanti(T.ui.ok)}`);
    $('#sl').oninput = e => $('#nu').textContent = e.target.value;
    await tocco('#av'); const v = $('#sl').value;
    metti(`<p class="q">${t.q2}</p>` + scelte(t.sino, 'righe'));
    const no = await scelta(); await di(testo(no ? t.no : t.si, { v }), T.ui.piazza, no ? 'su' : '');
  },
  async t => { // le parole fantasma
    await di(t.via, T.ui.pronti);
    metti('<div class="notte"><p class="q" id="w"></p></div>');
    for (const w of t.lista) { $('#w').textContent = w; $('#w').animate([{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'none' }], 160); await aspetta(850) }
    metti(`<p class="q">${t.q}</p><div class="righe" style="max-width:560px">${t.opz.map(x => `<button class="sc" aria-pressed="false">${x}</button>`).join('')}</div>${avanti(T.ui.ok)}`);
    $$('.sc').forEach(b => b.onclick = () => { const p = b.getAttribute('aria-pressed') === 'false'; b.setAttribute('aria-pressed', p); b.classList.toggle('no', p) });
    await tocco('#av');
    const cad = $$('.sc')[t.fant].getAttribute('aria-pressed') === 'true';
    metti(dice(cad ? t.cad : t.salvo, cad ? '' : 'su') + `<p class="nota">${t.lista.join(', ')}.</p>` + avanti(T.ui.piazza)); await tocco('#av');
  },
  async t => { // il testimone
    await di(t.via, T.ui.guarda);
    metti(STRADA + timer(5)); await aspetta(5000);
    let n = 0;
    for (const [q, o, vera] of t.dom) { metti(`<p class="q">${q}</p>` + scelte(o)); if (await scelta() !== vera) n++ }
    metti(STRADA + dice(testo(n ? t.cad : t.salvo, { n }), n ? '' : 'su') + avanti(T.ui.piazza)); await tocco('#av');
  },
  async t => { // l'elefante
    await di(t.via, T.ui.pronti);
    metti(`<div class="notte" id="no"><p class="q">${t.non}</p></div>${timer(12)}<button class="btn" id="op">${t.ops}</button>`);
    let n = 0;
    $('#op').onclick = () => $('#no').insertAdjacentHTML('beforeend', ele(['#ff9ecb', '#ff7a59', '#6ec6ff'][n++ % 3], `left:${8 + Math.random() * 62}%;bottom:${5 + Math.random() * 30}%`));
    await aspetta(12000);
    await di(testo(n ? t.cad : t.zero, { n }));
    metti(`<p class="q">${t.stima}</p><p class="num" id="nu">1</p><input type="range" id="sl" min="0" max="40" value="1" aria-label="${t.stima}">${avanti(T.ui.ok)}`);
    $('#sl').oninput = e => $('#nu').textContent = e.target.value;
    await tocco('#av');
    const v = +$('#sl').value, bene = Math.abs(v - 6) <= 3;
    await di(testo(bene ? t.preso : t.quasi, { v }), T.ui.avanti, bene ? 'su' : '');
    return bene;
  },
  async t => { // la bestia e il virus
    await di(t.via, T.ui.leggi);
    const b = Math.random() < .5 ? 0 : 1; // come nello studio: metà dei lettori ne vede una, metà l'altra
    metti(`<div class="giornale"><b>${t.testata}</b><p class="nota">${t.art.replace('[]', t.imm[b])}</p></div><p class="q">${t.q}</p>` + scelte(t.rim)); await tocco('.sc');
    metti(`<p class="q">${t.perche}</p>` + scelte(t.motivi));
    await di(testo(await scelta() === 2 ? t.visto : t.cad, { w: t.parolina[b] }), T.ui.piazza);
  },
  async t => { // i tre cesti
    await di(t.via);
    const ic = ['soldi', 'guerra', 'strada'], giuste = await serie(mescola(t.frasi), f => `<p class="frase">«${f}»</p><div class="bidoni">${ic.map((x, i) => `<button class="sc" data-i="${i}">${cosa(x)}${t.cesti[i]}</button>`).join('')}</div>`);
    metti(dice(t.svela) + `<ul class="elenco">${t.coppie.map(([a, b], i) => `<li>${cosa(ic[i])}<span>${a}</span><em>${b}</em></li>`).join('')}</ul>` + avanti()); await tocco('#av');
   
    metti(`<p class="frase">${t.disc.replace('[]', `<button class="leva" id="leva">${t.leve[0]}</button>`)}</p><div id="bl" style="width:100%;max-width:560px">${ballo(0)}</div><p class="nota" id="nt">${t.racc[0]}</p><div id="cm"><button class="btn" id="av">${T.ui.cambia}</button></div>`);
    await tocco('#av,#leva');
    $('.frase').innerHTML = t.disc.replace('[]', `<span class="leva gira">${t.leve[1]}</span>`); $('#bl').innerHTML = ballo(1); $('#nt').textContent = t.racc[1]; $('#cm').innerHTML = avanti();
    await tocco('#av');
    return giuste >= t.frasi.length - 1;
  },
  async t => { // la fila
    await di(t.via, T.ui.pronti);
    const vuote = t.rich.filter(x => !x[1]);
    let n = 0;
    for (const [k, [f, buona]] of mescola(t.rich).entries()) {
      metti(fila(k) + `<p class="frase">«${f}»</p>${timer(8)}` + scelte(t.sino, 'righe'));
      if (await Promise.race([scelta(), aspetta(8000).then(() => 1)]) === 0 && !buona) n++;
    }
    metti(dice(testo(n ? t.cad : t.salvo, { n, tot: vuote.length }), n ? '' : 'su') + `<ul class="elenco">${vuote.map(x => `<li>«${x[0]}»</li>`).join('')}</ul>` + avanti(T.ui.piazza)); await tocco('#av');
  },
  async t => { // il banco e i cartellini
    await di(t.via, T.ui.pronti);
    const ks = Object.keys(t.merci), ord = mescola(ks), presi = [];
    let n = 0;
    for (const g of [0, 1]) { // il secondo giorno i cartellini passano alle altre tre cose
      const segnati = ord.slice(g * 3, g * 3 + 3);
      metti(`<p class="q">${t.giorni[g]}</p><div class="banco">${mescola(ks).map(k => `<button class="merce" aria-pressed="false" data-k="${k}">${cosa(k)}${t.merci[k]}${segnati.includes(k) ? `<span class="cart">${t.cart[segnati.indexOf(k)]}</span>` : ''}</button>`).join('')}</div><button class="btn" id="av" disabled>${T.ui.ok}</button>`);
      const su = () => $$('.merce[aria-pressed=true]');
      $$('.merce').forEach(b => b.onclick = () => { const p = b.getAttribute('aria-pressed') === 'true'; if (p || su().length < 3) b.setAttribute('aria-pressed', !p); $('#av').disabled = su().length !== 3 });
      await tocco('#av');
      presi.push(su().map(b => b.dataset.k)); n += presi[g].filter(k => segnati.includes(k)).length;
      if (!g) await di(t.notte);
    }
    await di(testo(n > 3 ? t.cad : t.salvo, { n, cambi: presi[0].filter(k => !presi[1].includes(k)).length }), T.ui.avanti, n > 3 ? '' : 'su');
   
    return await serie(mescola(t.etich), f => `<p class="q">${t.qe}</p><p class="frase">${f}</p>` + scelte(t.due, 'righe')) >= t.etich.length - 1;
  },
  async t => { // il cartello dell'albergo
    await di(t.via);
    metti(`<p class="q">${t.q}</p>` + scelte(t.cartelli));
    await di(t.risp[await scelta()], T.ui.piazza);
  },
  async t => { // le carte del tempo
    const posa = async (q, est) => {
      const posti = Array(4).fill(-1), sole = est === undefined ? '' : `<div class="sole">${[0, 1].map(l => `<span>${l === est ? cosa('sole') + t.est : t.ovest}</span>`).join('')}</div>`;
      let coda = mescola([0, 1, 2, 3]), fatto;
      const g = giro, finito = new Promise(r => fatto = () => g === giro && r());
      metti(`<p class="q">${q}</p>${sole}<div class="tavolo">${posti.map((_, i) => `<button class="posto" aria-label="${t.posto} ${i + 1}"></button>`).join('')}</div><div id="ca"></div><div class="righe" id="cm"></div>`);
      const disegna = () => {
        $('#ca').innerHTML = coda.length ? `<div class="carta">${CRESCE[coda[0]]}<span class="sr">${t.carte[coda[0]]}</span></div>` : '';
        $('#cm').innerHTML = coda.length ? `<p class="nota">${t.dove}</p>` : `<button class="btn due" id="ri">${T.ui.rifai}</button>${avanti(T.ui.ok)}`;
        $$('.posto').forEach((b, i) => { b.innerHTML = posti[i] < 0 ? '' : CRESCE[posti[i]]; b.classList.toggle('p', posti[i] >= 0) });
        if (!coda.length) { $('#ri').onclick = () => { posti.fill(-1); coda = mescola([0, 1, 2, 3]); disegna() }; $('#av').onclick = fatto }
      };
      $$('.posto').forEach((b, i) => b.onclick = () => { if (posti[i] < 0 && coda.length) { posti[i] = coda.shift(); disegna() } });
      disegna(); await finito;
      return posti.join('');
    };
    await di(t.via);
    const mio = await posa(t.q0);
    await di(mio === '0123' ? t.sd : mio === '3210' ? t.ds : t.altro);
    await di(t.popolo);
    const a = await posa(t.q1, 1) === '3210'; await di(a ? t.si1 : t.no1, T.ui.avanti, a ? 'su' : '');
    const b = await posa(t.q2, 0) === '0123'; await di(b ? t.si2 : t.no2, T.ui.avanti, b ? 'su' : '');
    return a && b;
  },
  async t => { // i due blu
    const c = i => `hsl(${(200 + i * 1.5).toFixed(1)} 78% ${(80 - i * 2.6).toFixed(1)}%)`;
    await di(t.via);
    metti(`<p class="q">${t.q}</p><div class="blu">${Array.from({ length: 20 }, (_, i) => `<i style="background:${c(i)}"></i>`).join('')}<u id="li"></u></div><div class="sole"><span>${t.chiaro}</span><span>${t.scuro}</span></div><input type="range" id="sl" min="4" max="16" step=".5" value="5" aria-label="${t.q}">${avanti(T.ui.ok)}`);
    const li = () => $('#li').style.left = $('#sl').value * 5 + '%'; li(); $('#sl').oninput = li;
    await tocco('#av');
    const f = Math.round($('#sl').value), tempi = [[], []];
    await di(t.gara, T.ui.pronti);
    let giuste = 0;
    // [uguale, diverso, 1 se stanno ai due lati del confine scelto]: la distanza è sempre tre gradini
    for (const [k, [a, b, x]] of mescola([[f - 2, f + 1, 1], [f + 1, f - 2, 1], [f - 1, f + 2, 1], [f - 4, f - 1, 0], [f + 3, f, 0], [f - 1, f - 4, 0]]).entries()) {
      metti(`<p class="cento">${k + 1} / 6</p><p class="q">${t.uguale}</p><div class="tris"><i style="background:${c(a)}"></i><div>${mescola([a, b]).map((k, j) => `<button data-k="${k}" style="background:${c(k)}" aria-label="${t.quadrato} ${j + 1}"></button>`).join('')}</div></div>`);
      const t0 = performance.now();
      const bt = await tocco('.tris button'), ok = +bt.dataset.k === a, t1 = performance.now();
      if (ok) { giuste++; tempi[x].push(t1 - t0) }
      bt.classList.add(ok ? 'bene' : 'male'); if (!ok) $(`.tris button[data-k="${a}"]`).classList.add('bene'); $$('.tris button').forEach(e => e.disabled = true); await aspetta(ok ? 380 : 650);
    }
    const [den, olt] = tempi.map(a => a.length ? Math.round(a.reduce((x, y) => x + y) / a.length) + ' ms' : '–');
    metti(`<p class="q">${testo(t.esito, { g: giuste })}</p><ul class="elenco"><li><span>${t.oltre}</span><em>${olt}</em></li><li><span>${t.dentro}</span><em>${den}</em></li></ul>` + dice(t.russi) + avanti()); await tocco('#av');
    return giuste >= 5;
  },
  async t => { // la prima pagina
    await di(t.via, T.ui.pronti);
    const tit = mescola(t.titoli);
    let n = 0;
    for (const [k, [f, nome]] of tit.entries()) { n += await parola(f, { prova: 1, testata: t.testata, capo: `<p class="cento">${k + 1} / ${tit.length}</p>`, fine: nome }) }
    await di(testo(t.esito, { n, tot: tit.length }), T.ui.avanti, 'su');
    return n >= 7 ? 2 : n >= 4 ? 1 : 0;
  }
];

/* ---------- pagine ---------- */
const INDIETRO = svg('0 0 24 24', '<path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>');
const colore = q => document.body.style.setProperty('--q', q);
const figurina = (i, n) => { const t = T.tappe[i]; return `<article class="fig"><div class="capo">${svg('0 0 100 150', casa(i, T.storte[i]))}<div><h2>${t.nome}</h2><p>${t.di || T.quartieri[i / 3 | 0].autore}</p><div class="stelle" role="img" aria-label="${n} / 3">${tre(n)}</div></div></div><p>${t.che}</p><div class="mossa"><b>${T.ui.mossa}</b>${t.mossa}</div><details><summary>${T.ui.studio}</summary><p>${t.studio}</p></details></article>` };
function mappa() {
  const fatte = S.filter(Boolean).length, prossima = S.indexOf(0), fine = prossima < 0, lettere = fine ? T.dritte : T.storte, u = T.ui;
  colore('var(--sole)');
  const c = T.tappe.map((t, i) => `<a class="casa ${S[i] ? 'ok' : ''} ${i === prossima ? 'ora' : ''}" href="#${i + 1}" aria-label="${i + 1}. ${t.tit}, ${S[i]} / 3">${svg('0 0 100 150', casa(i, lettere[i]))}<span class="st">${S[i] ? tre(S[i]) : ''}</span></a>`);
  main.innerHTML = `<section class="cielo"><div class="alto"><div><h1>${fine ? u.h1fine : u.h1}</h1><p>${fine ? u.sottofine : fatte ? testo(u.sottodopo, { n: 12 - fatte }) : u.sotto}</p><a class="btn" href="#${fine ? 'mosse' : prossima + 1}">${fine ? u.mosse : fatte ? u.continua : u.inizia}</a></div><div class="coco">${coco(fine ? 'su' : '')}</div></div><div class="riga">${c.slice(0, T.taglio).join('')}</div><div class="riga sotto">${c.slice(T.taglio).join('')}</div></section><section class="quart"><div>${T.quartieri.map((q, j) => `<div class="qq" style="--q:${Q[j]}"><h3>${q.nome}</h3><p>${q.di}</p>${[0, 1, 2].map(n => { const i = j * 3 + n; return `<a href="#${i + 1}"><span>${lettere[i]}</span>${T.tappe[i].tit}<small>${S[i] ? S[i] + '/3' : ''}</small></a>` }).join('')}</div>`).join('')}</div></section>`;
}
async function tappa(i) {
  const t = T.tappe[i], u = T.ui; colore(Q[i / 3 | 0]);
  main.innerHTML = `<section class="tappa"><div class="testa"><a href="#" aria-label="${u.mappa}">${INDIETRO}</a><b>${t.tit}</b><span class="passi" role="img" aria-label="0 / 3">${tre(0)}</span></div><div id="sc" tabindex="-1"></div></section>`;
 
  vinte = 0;
  let n = 1 + Number(await PROVE[i](t) || 0); guadagna(n);
  if (t.piazza) { n += await piazza(t.piazza) }
  if (t.parola) { n += await parola(t.parola[0], { tip: t.parola[1], fine: t.parola[2] }) }
  const prima = S.every(Boolean); S[i] = Math.max(S[i], n); salva();
  const pross = S.indexOf(0), mp = c => `<a class="btn ${c}" href="#">${u.mappa}</a>`;
  metti(`<p class="q">${u.svela}</p>${figurina(i, n)}<div class="righe">${pross < 0 ? mp('') : `<a class="btn" href="#${pross + 1}">${u.prossima}</a>${mp('due')}`}</div>`);
  if (!prima && pross < 0) coriandoli();
}
function coriandoli() {
  const d = document.createElement('div'); d.className = 'conf';
  d.innerHTML = Array.from({ length: 70 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${['#d62f0c', '#2f7de0', '#0f7a4f', '#ffd23f', '#1f1a5e'][i % 5]};animation-duration:${2 + Math.random() * 2}s;animation-delay:${Math.random()}s"></i>`).join('');
  document.body.append(d); setTimeout(() => d.remove(), 5200);
}
function mosse() {
  const u = T.ui; colore('var(--sole)');
  main.innerHTML = `<section class="pag"><h1>${u.mosse}</h1><p>${u.mosseP}</p>${T.tappe.map((t, i) => S[i] ? figurina(i, S[i]) : `<a class="chiusa" href="#${i + 1}"><span>${t.tit}</span><span>${u.gioca}</span></a>`).join('')}<h2>${u.chiT}</h2><ul class="elenco" style="max-width:none">${T.quartieri.map(q => `<li><span><b>${q.autore}</b><br>${q.bio}</span></li>`).join('')}</ul><h2>${u.onesti}</h2>${u.onestiP.map(x => `<p>${x}</p>`).join('')}<details><summary>${u.fonti}</summary><ul>${T.fonti.map(x => `<li>${x}</li>`).join('')}</ul></details><div class="righe" style="justify-content:flex-start"><a class="btn" href="#">${u.mappa}</a><button class="btn due" id="zero">${u.azzera}</button></div></section>`;
  let sicuro;
  $('#zero').onclick = e => { if (!sicuro) { sicuro = 1; e.target.textContent = u.sicuro; return } S.fill(0); salva(); location.hash = '' };
}
function vai() { giro++; const h = location.hash.slice(1); h === 'mosse' ? mosse() : +h >= 1 && +h <= 12 ? tappa(+h - 1) : mappa(); scrollTo(0, 0) }
addEventListener('hashchange', vai); vai();
