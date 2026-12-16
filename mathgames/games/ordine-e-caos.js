/* Ordine e caos (Order and Chaos) · Stephen Sniderman, 1981 */
(() => {
  const N = 6;
  // the run of 5+ equal symbols through (r,c), as [[r,c]...], or null
  function cinque(b, r, c) {
    const v = b[r][c];
    if (!v) return null;
    for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
      const run = [[r, c]];
      for (const s of [1, -1]) for (let k = 1; b[r + s * k * dr]?.[c + s * k * dc] === v; k++) run.push([r + s * k * dr, c + s * k * dc]);
      if (run.length >= 5) return run;
    }
    return null;
  }
  {
    const b = Array.from({ length: N }, () => Array(N).fill(null)); for (let c = 0; c < 5; c++) b[2][c] = 'X';
    console.assert(cinque(b, 2, 4)?.length === 5 && !(b[3][0] = 'O', cinque(b, 3, 0)), 'ordine e caos: cinque in fila');
  }
  // the 32 runs of five cells, and how much Order likes a board: runs with one kind of symbol only, the fuller the better
  const FILE = [[0, 1], [1, 0], [1, 1], [1, -1]].flatMap(([dr, dc]) => Array.from({ length: N * N }, (_, i) => [0, 1, 2, 3, 4].map(k => [Math.floor(i / N) + k * dr, i % N + k * dc])))
    .filter(l => l.every(([r, c]) => r >= 0 && c >= 0 && r < N && c < N));
  console.assert(FILE.length === 32, 'ordine e caos: 32 file da cinque');
  const PESO = [0, 1, 5, 25, 200, 1e6];
  const ordine = b => {
    let s = 0;
    for (const l of FILE) { let x = 0, o = 0; for (const [r, c] of l) { const v = b[r][c]; if (v === 'X') x++; else if (v) o++; } if (!x || !o) s += PESO[x + o]; }
    return s;
  };
  const mosse = b => b.flatMap((row, r) => row.flatMap((v, c) => v ? [] : [[r, c, 'X'], [r, c, 'O']]));

  GIOCHI.push({
    id: 'ordine-e-caos',
    nome: 'Ordine e caos',
    frase: 'Tutti e due mettono X e O. Ordine vuole cinque uguali in fila, Caos vuole impedirlo.',
    chips: ['1 o 2 giocatori', '10 minuti', 'ruoli diversi', 'combinatoria'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g class="matita" stroke-width="1.5"><path d="M25 10V80M48 10V80M71 10V80M94 10V80M10 25H110M10 48H110M10 71H110"/></g><g stroke-width="3" stroke-linecap="round" style="fill:none"><path class="c0" d="M30 30l13 13m0-13l-13 13M53 30l13 13m0-13l-13 13M76 30l13 13m0-13l-13 13"/><circle class="c1" cx="59" cy="60" r="7"/><circle class="c1" cx="36" cy="60" r="7"/></g></svg>`,
    regole: [
      'Il tavolo è 6 × 6. Blu è Ordine, Rosso è Caos.',
      'Al suo turno ognuno mette una X o una O in una casella libera: tutti e due possono usare entrambi i segni. Sullo schermo: un tocco mette X, due tocchi veloci mettono O (da tastiera: tasti X e O).',
      'Le caselle cerchiate tratteggiate sono quelle dove, con il segno indicato, Ordine farebbe cinque alla mossa dopo.',
      'Ordine vince se compaiono cinque (o più) segni uguali in fila: in orizzontale, verticale o diagonale.',
      'Caos vince se il tavolo si riempie senza cinque in fila.'
    ],
    perche: 'Poiché tutti e due usano gli stessi segni, ogni mossa può aiutare l\'avversario: il gioco è tutto nel guardare le file ancora "vive", cioè quelle dove cinque uguali sono ancora possibili, e contare quante ne restano. Caos cerca di rompere ogni fila con il segno sbagliato al momento giusto.',
    viewBox: '0 0 400 480',
    avvio(svg, ui) {
      const L = 60, O = 20, cx = c => O + c * L + L / 2, cy = r => O + r * L + L / 2;
      const b = Array.from({ length: N }, () => Array(N).fill(null)), chi = Array.from({ length: N }, () => Array(N).fill(null));
      let p = 0, finito = false, ultima = null, vinta = null, attesa = null;   // attesa: [r, c, timer] of a first tap still waiting for a second
      const fondo = S('g', {}, svg), avvisi = S('g', {}, svg), segni = S('g', {}, svg), tocchi = S('g', {}, svg), sotto = S('g', {}, svg);
      const griglia = S('g', { class: 'mano matita', 'stroke-width': 2 }, svg);
      for (let i = 1; i < N; i++) {
        S('line', { x1: O, y1: O + i * L, x2: O + N * L, y2: O + i * L }, griglia);
        S('line', { x1: O + i * L, y1: O, x2: O + i * L, y2: O + N * L }, griglia);
      }
      S('rect', { x: O, y: O, width: N * L, height: N * L, rx: 6, class: 'mano inchiostro', 'stroke-width': 3, style: 'fill:none' }, svg);
      // symbols are neutral ink: in this game what counts is X or O, not who drew it
      const disegnaSegno = (v, x, y, r, attrs, par) => v === 'X'
        ? S('path', { d: `M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, ...attrs }, par)
        : S('circle', { cx: x, cy: y, r: r * 1.15, ...attrs }, par);
      // empty cells where one more symbol makes five in a row: Order's threats, Chaos's emergencies
      const minacce = () => {
        const out = [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!b[r][c]) {
          const v = ['X', 'O'].filter(t => { b[r][c] = t; const w = cinque(b, r, c); b[r][c] = null; return w; });
          if (v.length) out.push([r, c, v]);
        }
        return out;
      };
      function disegna() {
        for (const g of [fondo, avvisi, segni, tocchi, sotto]) g.innerHTML = '';
        if (ultima) S('rect', { x: O + ultima[1] * L + 3, y: O + ultima[0] * L + 3, width: L - 6, height: L - 6, rx: 6, class: 'bg' + chi[ultima[0]][ultima[1]] }, fondo);
        if (!finito) for (const [r, c, v] of minacce()) {
          S('circle', { cx: cx(c), cy: cy(r), r: 22, style: 'fill:none;stroke:var(--p1)', 'stroke-width': 2.5, 'stroke-dasharray': '4 5' }, avvisi);
          S('text', { x: cx(c), y: cy(r) + 1, class: 'scritta', 'font-size': 18, style: 'fill:var(--p1)' }, avvisi).textContent = v.join('/');
        }
        b.forEach((row, r) => row.forEach((v, c) => {
          if (v) return disegnaSegno(v, cx(c), cy(r), 15, { class: 'mano inchiostro', 'stroke-width': 5, 'stroke-linecap': 'round', style: 'fill:none' }, segni);
          if (finito) return;
          const g = S('g', {}, tocchi), qui = attesa && attesa[0] === r && attesa[1] === c;
          // a first tap shows X right away; a second tap on the same cell makes it O
          if (qui) { S('rect', { x: O + c * L + 3, y: O + r * L + 3, width: L - 6, height: L - 6, rx: 6, class: 'bg' + p }, g); disegnaSegno('X', cx(c), cy(r), 15, { class: 'inchiostro', 'stroke-width': 5, 'stroke-linecap': 'round', style: 'fill:none' }, g); }
          else disegnaSegno('X', cx(c), cy(r), 13, { class: 'ghost', 'stroke-width': 4, 'stroke-linecap': 'round', style: 'fill:none' }, g);
          S('rect', { x: cx(c) - L / 2, y: cy(r) - L / 2, width: L, height: L, class: 'hit' }, g);
          mossa(g, `Fila ${r + 1}, colonna ${c + 1}: un tocco X, due tocchi O, oppure tasti X e O`, () => tocca(r, c));
          g.addEventListener('keydown', e => { const k = e.key.toUpperCase(); if (k === 'X' || k === 'O') { e.preventDefault(); if (attesa) clearTimeout(attesa[2]); attesa = null; metti(r, c, k); } });
        }));
        if (vinta) {
          const [a, z] = [vinta[0], vinta[vinta.length - 1]];
          S('line', { x1: cx(a[1]), y1: cy(a[0]), x2: cx(z[1]), y2: cy(z[0]), class: 'c0', 'stroke-width': 9, 'stroke-linecap': 'round', style: 'opacity:.55' }, segni);
        }
        // legend: one tap X, two taps O
        [['X', '1 tocco', 70], ['O', '2 tocchi', 200]].forEach(([v, t, x]) => {
          disegnaSegno(v, x, 418, 12, { class: 'inchiostro', 'stroke-width': 4.5, 'stroke-linecap': 'round', style: 'fill:none' }, sotto);
          S('text', { x: x + 52, y: 419, class: 'scritta', 'font-size': 20, style: 'fill:var(--soft)' }, sotto).textContent = t;
        });
        const libere = b.flat().filter(v => !v).length;
        S('text', { x: 345, y: 405, class: 'scritta', 'font-size': 30, style: 'fill:var(--ink)' }, sotto).textContent = libere;
        S('text', { x: 345, y: 432, class: 'scritta', 'font-size': 15, style: 'fill:var(--soft)' }, sotto).textContent = 'caselle libere';
      }
      function tocca(r, c) {
        if (finito || b[r][c]) return;
        if (attesa && attesa[0] === r && attesa[1] === c) { clearTimeout(attesa[2]); attesa = null; return metti(r, c, 'O'); }
        if (attesa) { clearTimeout(attesa[2]); const [ar, ac] = attesa; attesa = null; metti(ar, ac, 'X'); if (finito || b[r][c]) return; }
        attesa = [r, c, setTimeout(() => { attesa = null; if (svg.isConnected) metti(r, c, 'X'); }, 450)];
        disegna();
      }
      function metti(r, c, segno) {
        if (finito || b[r][c]) return;
        b[r][c] = segno; chi[r][c] = p; ultima = [r, c];
        vinta = cinque(b, r, c);
        if (vinta) { finito = true; disegna(); ui.fine(`Vince ${NOMI[0]}!`); return ui.dici(`Cinque ${segno} in fila: vince Ordine.`); }
        if (b.every(row => row.every(Boolean))) { finito = true; disegna(); ui.fine(`Vince ${NOMI[1]}!`); return ui.dici('Tavolo pieno senza cinque in fila: vince Caos.'); }
        p = 1 - p; ui.turno(p);
        const m = minacce().length;
        ui.dici(p ? (m ? `Caos: ci sono ${m} caselle segnate dove Ordine vince alla prossima. Bloccale!` : 'Caos: rompi le file.')
                  : (m ? `Ordine: ${m} caselle segnate ti fanno vincere subito.` : 'Ordine: cerca cinque in fila.'));
        disegna();
      }
      ui.dici(`Ordine (${NOMI[0]}) comincia. Un tocco su una casella mette X, due tocchi mettono O.`);
      disegna();
      // its move, then the best answer of the other side
      return facile => metti(...migliore(mosse(b), ([r, c, s]) => {
        b[r][c] = s;
        let v = ordine(b);
        if (v < 1e6) {
          const poi = mosse(b).map(([rr, cc, t]) => { b[rr][cc] = t; const w = ordine(b); b[rr][cc] = null; return w; });
          if (poi.length) v = p ? Math.max(...poi) : Math.min(...poi);
        } else v *= 2;                                    // five now beats five later
        b[r][c] = null;
        return p ? -v : v;
      }, facile));
    }
  });
})();
