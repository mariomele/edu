/* Soffioni e vento (Dandelions) */
(() => {
  const N = 5, TURNI = 7;
  const DIR = [['nord', 0, -1, '↑'], ['nord-est', 1, -1, '↗'], ['est', 1, 0, '→'], ['sud-est', 1, 1, '↘'],
               ['sud', 0, 1, '↓'], ['sud-ovest', -1, 1, '↙'], ['ovest', -1, 0, '←'], ['nord-ovest', -1, -1, '↖']];
  // every flower sends seeds along the wind direction, all the way to the edge
  function soffia(b, [, dx, dy]) {
    const fiori = [];
    b.forEach((row, y) => row.forEach((v, x) => v === 'F' && fiori.push([x, y])));
    const nuovi = [];
    for (const [fx, fy] of fiori) { let x = fx, y = fy, k = 0; while ((x += dx) >= 0 && (y += dy) >= 0 && x < N && y < N) { k++; if (b[y][x] === null) { b[y][x] = 's'; nuovi.push([x, y, k]); } } }
    return nuovi;
  }
  {
    const b = Array.from({ length: N }, () => Array(N).fill(null)); b[0][0] = 'F';
    soffia(b, DIR[3]);
    console.assert(b[4][4] === 's' && b[1][1] === 's' && b[0][1] === null, 'soffioni: il vento porta i semi fino al bordo');
  }
  // the same lawn as bits: cell y*5+x, and the cells each wind reaches from each cell
  const RAGGI = Array.from({ length: N * N }, (_, i) => DIR.map(([, dx, dy]) => { let m = 0; for (let x = i % N + dx, y = Math.floor(i / N) + dy; x >= 0 && y >= 0 && x < N && y < N; x += dx, y += dy) m |= 1 << y * N + x; return m; }));
  const quanti = m => { let k = 0; for (; m; m &= m - 1) k++; return k; };
  const PIENO = (1 << N * N) - 1;
  const semi = (fiori, d) => { let m = 0; for (const f of fiori) m |= RAGGI[f][d]; return m; };
  // value for the dandelions: cells covered now, plus a little for those a wind still to come would cover
  const stima = (fiori, cop, venti) => quanti(cop) + .3 * quanti(venti.reduce((m, d) => m | semi(fiori, d), cop));
  // the dandelions plant, then the wind blows; turni = winds left, prof = half-moves to look ahead
  function pianta(fiori, cop, venti, turni, prof, a, z) {
    if (!prof) return stima(fiori, cop, venti);
    let top = -Infinity;
    for (let c = 0; c < N * N && top < z; c++) if (!fiori.includes(c)) { top = Math.max(top, soffio([...fiori, c], cop | 1 << c, venti, turni, prof - 1, a, z)); a = Math.max(a, top); }
    return top;
  }
  function soffio(fiori, cop, venti, turni, prof, a, z) {
    if (cop === PIENO) return 1000 + turni;
    if (!prof) return stima(fiori, cop, venti);
    let top = Infinity;
    for (const d of venti) {
      const m = cop | semi(fiori, d);
      top = Math.min(top, m === PIENO ? 1000 + turni : turni === 1 ? quanti(m) - 1000 : pianta(fiori, m, venti.filter(x => x !== d), turni - 1, prof - 1, a, z));
      z = Math.min(z, top); if (top <= a) break;
    }
    return top;
  }

  GIOCHI.push({
    id: 'soffioni',
    nome: 'Soffioni e vento',
    frase: 'Uno pianta soffioni, l\'altro sceglie da dove soffia il vento. Il prato sarà tutto coperto?',
    chips: ['1 o 2 giocatori', '5 minuti', 'geometria', 'ruoli diversi'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><rect x="20" y="12" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="34" y="12" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="48" y="12" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="62" y="12" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="76" y="12" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="20" y="26" width="13" height="13" rx="2" style="fill:var(--p1-bg)"/><rect x="34" y="26" width="13" height="13" rx="2" style="fill:var(--p1-bg)"/><rect x="48" y="26" width="13" height="13" rx="2" style="fill:var(--p1-bg)"/><rect x="62" y="26" width="13" height="13" rx="2" style="fill:var(--p1-bg)"/><rect x="76" y="26" width="13" height="13" rx="2" style="fill:var(--p1-bg)"/><rect x="20" y="40" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="34" y="40" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="48" y="40" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="62" y="40" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="76" y="40" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="20" y="54" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="34" y="54" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="48" y="54" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="62" y="54" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="76" y="54" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="20" y="68" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="34" y="68" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="48" y="68" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="62" y="68" width="13" height="13" rx="2" style="fill:var(--prato)"/><rect x="76" y="68" width="13" height="13" rx="2" style="fill:var(--prato)"/><g style="stroke:var(--p1);fill:none" stroke-width="1.3" stroke-linecap="round"><line x1="34" y1="33" x2="43.0" y2="33.0"/><line x1="34" y1="33" x2="41.8" y2="37.5"/><line x1="34" y1="33" x2="38.5" y2="40.8"/><line x1="34" y1="33" x2="34.0" y2="42.0"/><line x1="34" y1="33" x2="29.5" y2="40.8"/><line x1="34" y1="33" x2="26.2" y2="37.5"/><line x1="34" y1="33" x2="25.0" y2="33.0"/><line x1="34" y1="33" x2="26.2" y2="28.5"/><line x1="34" y1="33" x2="29.5" y2="25.2"/><line x1="34" y1="33" x2="34.0" y2="24.0"/><line x1="34" y1="33" x2="38.5" y2="25.2"/><line x1="34" y1="33" x2="41.8" y2="28.5"/><g transform="translate(48 33) rotate(-90)"><path d="M0 4V-1M0-1l-3-3M0-1v-4M0-1l3-3"/></g><g transform="translate(62 33) rotate(-90)"><path d="M0 4V-1M0-1l-3-3M0-1v-4M0-1l3-3"/></g><g transform="translate(76 33) rotate(-90)"><path d="M0 4V-1M0-1l-3-3M0-1v-4M0-1l3-3"/></g><g transform="translate(90 33) rotate(-90)"><path d="M0 4V-1M0-1l-3-3M0-1v-4M0-1l3-3"/></g></g><circle cx="34" cy="33" r="2.5" style="fill:var(--p1)"/><path class="c1" d="M98 62h16m-5-5l5 5l-5 5" stroke-width="3" stroke-linecap="round" style="fill:none"/></svg>`,
    regole: [
      'Il prato è una griglia 5 × 5. Blu è i soffioni, Rosso è il vento.',
      'A turno: Blu pianta un soffione in una casella senza fiori; poi Rosso sceglie una delle otto direzioni del vento. Ogni direzione si usa una volta sola.',
      'Quando soffia il vento, ogni soffione sparge semi in quella direzione, su tutte le caselle in fila fino al bordo.',
      'Si giocano sette turni. Se alla fine tutte le caselle hanno un fiore o un seme vincono i soffioni, altrimenti vince il vento.'
    ],
    perche: 'I due giocatori non fanno la stessa cosa: uno lavora con le posizioni, l\'altro con le direzioni. Per difendersi il vento deve capire quali caselle nessuna direzione rimasta può più raggiungere, e i soffioni devono scegliere posti da cui le direzioni future coprano più caselle. È un piccolo esercizio di geometria su una griglia.',
    viewBox: '0 0 400 470',
    avvio(svg, ui) {
      const L = 60, X0 = 50, Y0 = 10, cx = x => X0 + x * L + L / 2, cy = y => Y0 + y * L + L / 2;
      const b = Array.from({ length: N }, () => Array(N).fill(null)), usate = new Set();
      const verso = Array.from({ length: N }, () => Array(N).fill(0));   // wind that brought each seed
      let turno = 1, fase = 'fiore', finito = false, ultimo = -1, nuovi = [], scie = [];
      // fixed pseudo-random grass tufts, so they don't jump at every redraw
      const ciuffi = Array.from({ length: N * N }, (_, i) => [[(i * 37) % 23 - 11, (i * 53) % 19 - 9], [(i * 29) % 21 - 10, (i * 41) % 17 + 4]]);
      const celle = S('g', {}, svg), scia = S('g', {}, svg), prato = S('g', {}, svg), tocchi = S('g', {}, svg), sotto = S('g', {}, svg);
      S('rect', { x: X0, y: Y0, width: N * L, height: N * L, rx: 6, class: 'mano inchiostro', 'stroke-width': 3, style: 'fill:none' }, svg);

      const soffione = (x, y, g, ghost) => {
        const f = S('g', { class: ghost ? 'ghost' : 'mano', style: ghost ? '' : 'stroke:var(--p1)' }, g);
        S('circle', { cx: cx(x), cy: cy(y), r: 21, style: 'fill:var(--sheet);stroke:none;opacity:.7' }, f);
        for (let k = 0; k < 16; k++) {
          const a = k * Math.PI / 8 + (x + y) * .2, x2 = cx(x) + 19 * Math.cos(a), y2 = cy(y) + 19 * Math.sin(a);
          S('line', { x1: cx(x), y1: cy(y), x2, y2, 'stroke-width': 1.4 }, f);
          S('circle', { cx: x2, cy: y2, r: 2.2, style: ghost ? '' : 'fill:var(--p1);stroke:none' }, f);
        }
        S('circle', { cx: cx(x), cy: cy(y), r: 5, style: ghost ? '' : 'fill:var(--p1);stroke:none' }, f);
      };
      // a parachute seed: body leads, filaments trail behind the wind
      const seme = (x, y, d, g) => {
        const [, dx, dy] = DIR[d], rot = Math.atan2(-dy, -dx) * 180 / Math.PI + 90;
        const s = S('g', { transform: `translate(${cx(x)} ${cy(y)}) rotate(${rot})`, style: 'stroke:var(--p1);stroke-linecap:round' }, g);
        S('line', { x1: 0, y1: 9, x2: 0, y2: -3, 'stroke-width': 2 }, s);
        S('ellipse', { cx: 0, cy: 11, rx: 2.5, ry: 4, style: 'fill:var(--p1);stroke:none' }, s);
        for (const a of [-60, -30, 0, 30, 60]) {
          const r = a * Math.PI / 180, x2 = 11 * Math.sin(r), y2 = -3 - 11 * Math.cos(r);
          S('line', { x1: 0, y1: -3, x2, y2, 'stroke-width': 1.3 }, s);
          S('circle', { cx: x2, cy: y2, r: 1.6, style: 'fill:var(--p1);stroke:none' }, s);
        }
      };
      const freccia = (x, y, d, g, cls) => {
        const [, dx, dy] = DIR[d];
        S('path', { d: 'M-10 0H9M3-6l6 6l-6 6', transform: `translate(${x} ${y}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})`, class: cls, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', style: 'fill:none' }, g);
      };

      function disegna() {
        for (const g of [celle, scia, prato, tocchi, sotto]) g.innerHTML = '';
        b.forEach((row, y) => row.forEach((v, x) => {
          // covered cells turn blue, empty ones stay grass: coverage readable at a glance
          S('rect', { x: X0 + x * L + 2, y: Y0 + y * L + 2, width: L - 4, height: L - 4, rx: 5, style: `fill:var(--${v ? 'p1-bg' : 'prato'})` }, celle);
          if (!v) for (const [ox, oy] of ciuffi[y * N + x]) S('path', { d: `M${cx(x) + ox - 4} ${cy(y) + oy - 6}l4 6l4-7m-4 7v-8`, style: 'fill:none;stroke:var(--erba)', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, celle);
          if (v === 'F') soffione(x, y, prato);
          else if (v === 's') {
            const n = nuovi.find(([a, c]) => a === x && c === y), g = S('g', {}, prato);
            if (n) { const [, dx, dy] = DIR[ultimo]; g.setAttribute('class', 'vola'); g.style.cssText = `--dx:${-dx * n[2] * L}px;--dy:${-dy * n[2] * L}px;animation-delay:${n[2] * 70}ms`; }
            seme(x, y, verso[y][x], g);
          }
          if (!finito && fase === 'fiore' && v !== 'F') {
            const g = S('g', {}, tocchi);
            soffione(x, y, g, true);
            S('rect', { x: cx(x) - L / 2, y: cy(y) - L / 2, width: L, height: L, class: 'hit' }, g);
            mossa(g, `Pianta un soffione: fila ${y + 1}, colonna ${x + 1}`, () => fiore(x, y));
          }
        }));
        // the last gust stays drawn as a dashed trail until the next flower
        for (const [x1, y1, x2, y2] of scie) S('line', { x1: cx(x1), y1: cy(y1), x2: cx(x2), y2: cy(y2), class: 'c1', 'stroke-width': 2, 'stroke-dasharray': '2 7', 'stroke-linecap': 'round', style: 'opacity:.55' }, scia);

        // compass rose
        const RX = 200, RY = 395;
        S('circle', { cx: RX, cy: RY, r: 70, class: 'mano matita', 'stroke-width': 2, 'stroke-dasharray': '3 6', style: 'fill:none' }, sotto);
        S('path', { d: [0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * Math.PI / 4 - Math.PI / 2, r = k % 2 ? 9 : 24; return `${k ? 'L' : 'M'}${RX + r * Math.cos(a)} ${RY + r * Math.sin(a)}`; }).join('') + 'Z', class: 'mano', 'stroke-width': 2, style: 'fill:var(--p2-bg);stroke:var(--p2)' }, sotto);
        DIR.forEach((d, i) => {
          const [nome, dx, dy] = d, k = Math.hypot(dx, dy), x = RX + dx / k * 50, y = RY + dy / k * 50, g = S('g', {}, sotto), uso = usate.has(i), last = i === ultimo;
          S('circle', { cx: x, cy: y, r: 17, class: 'mano', 'stroke-width': 2.5, style: `fill:var(--${last ? 'p2' : uso ? 'sheet' : 'p2-bg'});stroke:var(--${uso && !last ? 'line' : 'p2'})` }, g);
          freccia(x, y, i, g, '');
          g.lastChild.style.stroke = `var(--${last ? 'sheet' : uso ? 'line' : 'p2'})`;
          if (uso && !last) S('line', { x1: x - 11, y1: y + 11, x2: x + 11, y2: y - 11, class: 'matita', 'stroke-width': 2.5 }, g);
          if (!finito && fase === 'vento' && !uso) {
            S('circle', { cx: x, cy: y, r: 21, class: 'ghost' }, g); S('circle', { cx: x, cy: y, r: 21, class: 'hit' }, g);
            mossa(g, `Vento da soffiare verso ${nome}`, () => vento(i));
          }
        });
        // turns left, and empty cells: the two numbers that decide the game
        S('text', { x: 62, y: 352, class: 'scritta', 'font-size': 20, style: 'fill:var(--soft)' }, sotto).textContent = 'turni';
        for (let t = 0; t < TURNI; t++) {
          const x = 26 + (t % 4) * 24, y = 380 + Math.floor(t / 4) * 26, fatto = t + 1 < turno || (t + 1 === turno && finito), ora = t + 1 === turno && !finito;
          S('circle', { cx: x, cy: y, r: 8, class: 'mano', 'stroke-width': ora ? 3 : 2, style: `fill:var(--${fatto ? 'ink' : 'sheet'});stroke:var(--${ora ? 'p2' : 'ink'})` }, sotto);
        }
        const vuote = b.flat().filter(v => v === null).length;
        S('text', { x: 340, y: 352, class: 'scritta', 'font-size': 20, style: 'fill:var(--soft)' }, sotto).textContent = 'prato libero';
        S('text', { x: 340, y: 398, class: 'scritta', 'font-size': 52, style: `fill:var(--${vuote ? 'erba' : 'p1'})` }, sotto).textContent = vuote;
        S('text', { x: 340, y: 432, class: 'scritta', 'font-size': 16, style: 'fill:var(--soft)' }, sotto).textContent = 'caselle su 25';
      }
      function fiore(x, y) { b[y][x] = 'F'; fase = 'vento'; nuovi = []; scie = []; ui.turno(1); ui.dici('Vento: scegli da che parte soffiare.'); disegna(); }
      function vento(i) {
        const [, dx, dy] = DIR[i];
        usate.add(i); ultimo = i;
        b.forEach((row, y) => row.forEach((v, x) => { if (v === 'F') { let ex = x, ey = y; while (ex + dx >= 0 && ey + dy >= 0 && ex + dx < N && ey + dy < N) { ex += dx; ey += dy; } if (ex !== x || ey !== y) scie.push([x, y, ex, ey]); } }));
        nuovi = soffia(b, DIR[i]);
        for (const [x, y] of nuovi) verso[y][x] = i;
        const vuote = b.flat().filter(v => v === null).length;
        if (!vuote) { finito = true; disegna(); ui.fine(`Vince ${NOMI[0]}!`); return ui.dici('Il prato è tutto coperto: vincono i soffioni.'); }
        if (turno === TURNI) { finito = true; disegna(); ui.fine(`Vince ${NOMI[1]}!`); return ui.dici(`Sette turni finiti: restano ${vuote} caselle libere, vince il vento.`); }
        turno++; fase = 'fiore'; ui.turno(0);
        ui.dici(`Il vento soffia verso ${DIR[i][0]}: ${nuovi.length} semi nuovi. Soffioni: pianta un fiore.`);
        disegna();
      }
      ui.dici(`Soffioni: pianta il primo fiore.`);
      disegna();
      return facile => {
        const t = b.flat(), fiori = t.flatMap((v, i) => v === 'F' ? [i] : []), cop = t.reduce((m, v, i) => v ? m | 1 << i : m, 0);
        const venti = DIR.map((_, i) => i).filter(i => !usate.has(i)), resta = TURNI - turno + 1, prof = resta <= 2 ? 4 : 3;
        if (fase === 'vento') return vento(migliore(venti, d => -dopo(d), facile));
        const c = migliore(t.flatMap((v, i) => v === 'F' ? [] : [i]), c => soffio([...fiori, c], cop | 1 << c, venti, resta, prof, -Infinity, Infinity), facile);
        fiore(c % N, Math.floor(c / N));
        function dopo(d) {
          const m = cop | semi(fiori, d);
          return m === PIENO ? 1000 : resta === 1 ? quanti(m) - 1000 : pianta(fiori, m, venti.filter(x => x !== d), resta - 1, prof, -Infinity, Infinity);
        }
      };
    }
  });
})();
