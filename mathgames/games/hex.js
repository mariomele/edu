/* Hex · Piet Hein, 1942; John Nash, 1948 */
(() => {
  const N = 9;
  const VICINI = [[-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0]];
  // Blu (0) joins left and right, Rosso (1) joins top and bottom; returns the winning path or null
  function collega(b, p) {
    const inizio = [], prec = new Map();
    for (let i = 0; i < N; i++) { const [r, c] = p === 0 ? [i, 0] : [0, i]; if (b[r][c] === p) { inizio.push([r, c]); prec.set(r * N + c, null); } }
    for (let i = 0; i < inizio.length; i++) {
      const [r, c] = inizio[i];
      if (p === 0 ? c === N - 1 : r === N - 1) { const via = []; for (let k = r * N + c; k !== null; k = prec.get(k)) via.push(k); return via; }
      for (const [dr, dc] of VICINI) {
        const rr = r + dr, cc = c + dc;
        if (b[rr]?.[cc] === p && !prec.has(rr * N + cc)) { prec.set(rr * N + cc, r * N + c); inizio.push([rr, cc]); }
      }
    }
    return null;
  }
  {
    const b = Array.from({ length: N }, () => Array(N).fill(null));
    for (let c = 0; c < N; c++) b[4][c] = 0;
    console.assert(collega(b, 0)?.length === N && collega(b, 1) === null, 'hex: riga dritta collega');
  }

  // fewest empty hexes p still needs to join its sides (0-1 BFS: own hex 0, empty 1, opponent wall)
  function manca(b, p) {
    const d = Array(N * N).fill(Infinity), coda = [];
    const costo = (r, c) => b[r][c] === p ? 0 : b[r][c] === null ? 1 : Infinity;
    for (let i = 0; i < N; i++) { const [r, c] = p === 0 ? [i, 0] : [0, i], k = costo(r, c); if (k < d[r * N + c]) { d[r * N + c] = k; k ? coda.push([r, c]) : coda.unshift([r, c]); } }
    while (coda.length) {
      const [r, c] = coda.shift();
      for (const [dr, dc] of VICINI) {
        const rr = r + dr, cc = c + dc; if (rr < 0 || cc < 0 || rr >= N || cc >= N) continue;
        const k = costo(rr, cc), nd = d[r * N + c] + k;
        if (nd < d[rr * N + cc]) { d[rr * N + cc] = nd; k ? coda.push([rr, cc]) : coda.unshift([rr, cc]); }
      }
    }
    let m = Infinity;
    for (let i = 0; i < N; i++) m = Math.min(m, p === 0 ? d[i * N + N - 1] : d[(N - 1) * N + i]);
    return m;
  }
  {
    const b = Array.from({ length: N }, () => Array(N).fill(null));
    console.assert(manca(b, 0) === N && manca(b, 1) === N, 'hex: tavolo vuoto, servono 9 esagoni');
    for (let c = 0; c < 4; c++) b[2][c] = 0;
    console.assert(manca(b, 0) === N - 4, 'hex: quattro già messi');
  }
  // how good each empty hex is for p, who moves: share of 1200 randomly filled boards won by p when that hex is p's
  function valori(b, p) {
    const vuoti = b.flatMap((row, r) => row.flatMap((v, c) => v === null ? [r * N + c] : [])), vinte = {}, volte = {};
    for (const i of vuoti) vinte[i] = volte[i] = 0;
    const meta = Math.ceil(vuoti.length / 2), t = b.map(row => [...row]);
    for (let g = 0; g < 1200; g++) {
      const ordine = mescola(vuoti);
      ordine.forEach((i, k) => t[Math.floor(i / N)][i % N] = k < meta ? p : 1 - p);
      const w = collega(t, p) ? 1 : 0;
      for (const i of ordine.slice(0, meta)) { volte[i]++; vinte[i] += w; }
    }
    return i => vinte[i] / (volte[i] || 1);
  }
  // the other half of a "bridge" of p that the opponent's hex [r, c] has just broken into, or null
  function ponte(b, p, r, c) {
    const mia = ([rr, cc]) => b[rr]?.[cc] === p || (p === 0 ? rr >= 0 && rr < N && (cc < 0 || cc >= N) : cc >= 0 && cc < N && (rr < 0 || rr >= N));
    const intorno = VICINI.map(([dr, dc]) => [r + dr, c + dc]);
    return intorno.find(([rr, cc]) => b[rr]?.[cc] === null && intorno.filter(([a, d]) => VICINI.some(([dr, dc]) => a + dr === rr && d + dc === cc)).every(mia)) || null;
  }
  {
    const b = Array.from({ length: N }, () => Array(N).fill(null)); b[3][4] = 1; b[5][3] = 1; b[4][3] = 0;
    console.assert(ponte(b, 1, 4, 3)?.join() === '4,4' && ponte(b, 0, 4, 3) === null, 'hex: ponte da chiudere');
  }

  GIOCHI.push({
    id: 'hex',
    nome: 'Hex',
    frase: 'Esagoni a rombo: Blu unisce i lati sinistro e destro, Rosso quelli sopra e sotto.',
    chips: ['1 o 2 giocatori', '10 minuti', 'topologia', 'niente pareggi'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g stroke-width="2.5" stroke-linejoin="round">${[[0,0,0],[0,1,null],[0,2,1],[1,0,null],[1,1,0],[1,2,1],[2,0,1],[2,1,0],[2,2,null]].map(([r,c,p])=>{const x=30+c*24+r*12,y=22+r*21;return `<path class="inchiostro" style="fill:var(--${p===0?'p1':p===1?'p2':'sheet'})" d="M${x} ${y-14}l12 7v14l-12 7l-12-7v-14z"/>`}).join('')}</g></svg>`,
    regole: [
      'Il tavolo è un rombo di 9 × 9 esagoni. A turno, ognuno colora un esagono libero.',
      'Blu vuole costruire una catena di esagoni blu che unisca il lato sinistro al lato destro.',
      'Rosso vuole unire il lato di sopra al lato di sotto.',
      'Vince chi completa per primo la sua catena. Gli esagoni colorati restano per sempre.',
      'Sotto il tavolo vedi quanti esagoni mancano a ciascuno, come minimo, per unire i propri lati.'
    ],
    opzioni: [{ id: 'scambio', testo: 'Regola dello scambio: dopo la prima mossa di Blu, Rosso può prendersi quell\'esagono' }],
    perche: 'In Hex non si può pareggiare: quando il tavolo è pieno, una delle due catene c\'è per forza, perché un muro che blocca Blu da sinistra a destra è proprio una strada rossa da sopra a sotto. Da qui John Nash dimostrò che chi comincia ha una strategia vincente, senza però sapere quale sia.',
    viewBox: '0 0 400 330',
    avvio(svg, ui, opz) {
      const s = 16, w = s * Math.sqrt(3), O = 22;
      const cx = (r, c) => O + w / 2 + c * w + r * w / 2, cy = (r, c) => O + s + r * 1.5 * s;
      const esa = (x, y, k = 1) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 180 * (60 * i - 90); return `${(x + s * k * Math.cos(a)).toFixed(1)},${(y + s * k * Math.sin(a)).toFixed(1)}`; }).join(' ');
      const b = Array.from({ length: N }, () => Array(N).fill(null));
      let p = 0, finito = false, ultima = null, mosse = 0, via = null;

      // home sides: Blu on left and right, Rosso on top and bottom
      const lati = S('g', { 'stroke-width': 7, 'stroke-linecap': 'round' }, svg);
      S('line', { x1: cx(0, 0) - w / 2, y1: cy(0, 0) - s - 5, x2: cx(0, N - 1) + w / 2, y2: cy(0, N - 1) - s - 5, class: 'c1' }, lati);
      S('line', { x1: cx(N - 1, 0) - w / 2, y1: cy(N - 1, 0) + s + 5, x2: cx(N - 1, N - 1) + w / 2, y2: cy(N - 1, N - 1) + s + 5, class: 'c1' }, lati);
      S('line', { x1: cx(0, 0) - w / 2 - 6, y1: cy(0, 0), x2: cx(N - 1, 0) - w / 2 - 6, y2: cy(N - 1, 0), class: 'c0' }, lati);
      S('line', { x1: cx(0, N - 1) + w / 2 + 6, y1: cy(0, N - 1), x2: cx(N - 1, N - 1) + w / 2 + 6, y2: cy(N - 1, N - 1), class: 'c0' }, lati);

      const celle = S('g', {}, svg), segni = S('g', {}, svg), tocchi = S('g', {}, svg), sotto = S('g', {}, svg);
      function disegna() {
        for (const g of [celle, segni, tocchi, sotto]) g.innerHTML = '';
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
          const v = b[r][c];
          S('polygon', { points: esa(cx(r, c), cy(r, c)), class: 'inchiostro', 'stroke-width': 1.5, style: `fill:var(--${v === 0 ? 'p1' : v === 1 ? 'p2' : 'sheet'})` }, celle);
          if (v !== null || finito) continue;
          const g = S('g', {}, tocchi);
          S('polygon', { points: esa(cx(r, c), cy(r, c), .6), class: 'ghost' }, g);
          S('polygon', { points: esa(cx(r, c), cy(r, c), .95), class: 'hit' }, g);
          mossa(g, `Esagono fila ${r + 1}, colonna ${c + 1}`, () => gioca(r, c));
        }
        if (ultima) S('circle', { cx: cx(...ultima), cy: cy(...ultima), r: 4.5, style: 'fill:var(--sheet)' }, segni);
        if (via) S('polyline', { points: via.map(k => `${cx(Math.floor(k / N), k % N)},${cy(Math.floor(k / N), k % N)}`).join(' '), style: 'fill:none;stroke:var(--sheet)', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, segni);
        // how many hexes each player still needs, at least
        [0, 1].forEach(q => {
          const m = manca(b, q), x = q ? 320 : 80;
          S('text', { x, y: 290, class: 'scritta c' + q, 'font-size': 34 }, sotto).textContent = m === Infinity ? '–' : m;
          S('text', { x, y: 316, class: 'scritta', 'font-size': 15, style: 'fill:var(--soft)' }, sotto).textContent = `mancano a ${NOMI[q]}`;
        });
        if (opz.scambio && mosse === 1 && p === 1 && !finito) {
          const g = S('g', {}, sotto);
          S('rect', { x: 140, y: 272, width: 120, height: 44, rx: 22, class: 'mano c1', 'stroke-width': 3, style: 'fill:var(--p2-bg)' }, g);
          S('text', { x: 200, y: 295, class: 'scritta c1', 'font-size': 20 }, g).textContent = '⇄ Scambia';
          S('rect', { x: 140, y: 272, width: 120, height: 44, class: 'hit' }, g);
          mossa(g, `Scambia: ${NOMI[1]} si prende l'esagono di ${NOMI[0]}`, scambia);
        }
      }
      function gioca(r, c) {
        if (finito || b[r][c] !== null) return;
        b[r][c] = p; ultima = [r, c]; mosse++;
        via = collega(b, p);
        if (via) { finito = true; disegna(); ui.fine(`Vince ${NOMI[p]}!`); return ui.dici(`${NOMI[p]} ha unito i suoi due lati.`); }
        p = 1 - p; ui.turno(p);
        ui.dici((p ? `${NOMI[1]}: da sopra a sotto.` : `${NOMI[0]}: da sinistra a destra.`) + (opz.scambio && mosse === 1 ? ' Puoi anche scambiare.' : ''));
        disegna();
      }
      // swap rule: the first hex becomes Rosso's, mirrored so it serves top-bottom
      function scambia() {
        const [r, c] = ultima;
        b[r][c] = null; b[c][r] = 1; ultima = [c, r]; mosse++;
        p = 0; ui.turno(0); ui.dici(`${NOMI[1]} ha scambiato. ${NOMI[0]}: da sinistra a destra.`);
        disegna();
      }
      ui.dici(`${NOMI[0]}: da sinistra a destra.`);
      disegna();
      return facile => {
        const vuoti = b.flatMap((row, r) => row.flatMap((v, c) => v === null ? [[r, c]] : []));
        if (opz.scambio && !mosse) return gioca(caso(2, 6), 1);        // a first hex not worth swapping
        if (opz.scambio && mosse === 1 && p === 1 && ultima[1] > 1 && ultima[1] < N - 2) return scambia();
        const chiude = q => vuoti.find(([r, c]) => { b[r][c] = q; const si = collega(b, q); b[r][c] = null; return si; });
        const urgente = chiude(p) || chiude(1 - p) || (ultima && ponte(b, p, ...ultima));
        const v = valori(b, p);
        gioca(...migliore(vuoti, q => q === urgente || urgente && q.join() === urgente.join() ? 9 : v(q[0] * N + q[1]), facile));
      };
    }
  });
})();
