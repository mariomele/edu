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

  GIOCHI.push({
    id: 'hex',
    nome: 'Hex',
    frase: 'Esagoni a rombo: Blu unisce i lati sinistro e destro, Rosso quelli sopra e sotto.',
    chips: ['2 giocatori', '10 minuti', 'topologia', 'niente pareggi'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g stroke-width="2.5" stroke-linejoin="round">${[[0,0,0],[0,1,null],[0,2,1],[1,0,null],[1,1,0],[1,2,1],[2,0,1],[2,1,0],[2,2,null]].map(([r,c,p])=>{const x=30+c*24+r*12,y=22+r*21;return `<path class="inchiostro" style="fill:var(--${p===0?'p1':p===1?'p2':'sheet'})" d="M${x} ${y-14}l12 7v14l-12 7l-12-7v-14z"/>`}).join('')}</g></svg>`,
    regole: [
      'Il tavolo è un rombo di 9 × 9 esagoni. A turno, ognuno colora un esagono libero.',
      'Blu vuole costruire una catena di esagoni blu che unisca il lato sinistro al lato destro.',
      'Rosso vuole unire il lato di sopra al lato di sotto.',
      'Vince chi completa per primo la sua catena. Gli esagoni colorati restano per sempre.'
    ],
    perche: 'In Hex non si può pareggiare: quando il tavolo è pieno, una delle due catene c\'è per forza, perché un muro che blocca Blu da sinistra a destra è proprio una strada rossa da sopra a sotto. Da qui John Nash dimostrò che chi comincia ha una strategia vincente, senza però sapere quale sia.',
    viewBox: '0 0 400 270',
    avvio(svg, ui) {
      const s = 16, w = s * Math.sqrt(3), O = 22;
      const cx = (r, c) => O + w / 2 + c * w + r * w / 2, cy = (r, c) => O + s + r * 1.5 * s;
      const esa = (x, y, k = 1) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 180 * (60 * i - 90); return `${(x + s * k * Math.cos(a)).toFixed(1)},${(y + s * k * Math.sin(a)).toFixed(1)}`; }).join(' ');
      const b = Array.from({ length: N }, () => Array(N).fill(null));
      let p = 0, finito = false;

      // home sides: Blu on left and right, Rosso on top and bottom
      const lati = S('g', { class: 'mano', 'stroke-width': 7, 'stroke-linecap': 'round' }, svg);
      S('line', { x1: cx(0, 0) - w / 2, y1: cy(0, 0) - s - 5, x2: cx(0, N - 1) + w / 2, y2: cy(0, N - 1) - s - 5, class: 'c1' }, lati);
      S('line', { x1: cx(N - 1, 0) - w / 2, y1: cy(N - 1, 0) + s + 5, x2: cx(N - 1, N - 1) + w / 2, y2: cy(N - 1, N - 1) + s + 5, class: 'c1' }, lati);
      S('line', { x1: cx(0, 0) - w / 2 - 6, y1: cy(0, 0), x2: cx(N - 1, 0) - w / 2 - 6, y2: cy(N - 1, 0), class: 'c0' }, lati);
      S('line', { x1: cx(0, N - 1) + w / 2 + 6, y1: cy(0, N - 1), x2: cx(N - 1, N - 1) + w / 2 + 6, y2: cy(N - 1, N - 1), class: 'c0' }, lati);

      const celle = S('g', { class: 'mano' }, svg), tocchi = S('g', {}, svg), vie = S('g', {}, svg);
      const forme = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        forme[r * N + c] = S('polygon', { points: esa(cx(r, c), cy(r, c)), class: 'inchiostro', 'stroke-width': 1.5, style: 'fill:var(--sheet)' }, celle);
        const g = S('g', {}, tocchi);
        S('polygon', { points: esa(cx(r, c), cy(r, c), .6), class: 'ghost' }, g);
        S('polygon', { points: esa(cx(r, c), cy(r, c), .95), class: 'hit' }, g);
        mossa(g, `Esagono fila ${r + 1}, colonna ${c + 1}`, () => {
          if (finito || b[r][c] !== null) return;
          b[r][c] = p; forme[r * N + c].style.fill = `var(--${p ? 'p2' : 'p1'})`; g.remove();
          const via = collega(b, p);
          if (via) {
            finito = true; tocchi.remove();
            S('polyline', { points: via.map(k => `${cx(Math.floor(k / N), k % N)},${cy(Math.floor(k / N), k % N)}`).join(' '), style: 'fill:none;stroke:var(--sheet)', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'mano' }, vie);
            ui.fine(`Vince ${NOMI[p]}!`);
            return ui.dici(`${NOMI[p]} ha unito i suoi due lati.`);
          }
          p = 1 - p; ui.turno(p);
          ui.dici(p ? 'Rosso: da sopra a sotto.' : 'Blu: da sinistra a destra.');
        });
      }
      ui.dici('Blu: da sinistra a destra.');
    }
  });
})();
