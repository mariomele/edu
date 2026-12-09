/* Ordine e caos (Order and Chaos) · Stephen Sniderman, 1981 */
(() => {
  const N = 6;
  // true if (r,c) belongs to 5 or more equal symbols in a row
  function cinque(b, r, c) {
    const v = b[r][c];
    return [[0, 1], [1, 0], [1, 1], [1, -1]].some(([dr, dc]) => {
      let n = 1;
      for (const s of [1, -1]) for (let k = 1; b[r + s * k * dr]?.[c + s * k * dc] === v; k++) n++;
      return n >= 5;
    });
  }
  {
    const b = Array.from({ length: N }, () => Array(N).fill(null)); for (let c = 0; c < 5; c++) b[2][c] = 'X';
    console.assert(cinque(b, 2, 4) && !(b[3][0] = 'O', cinque(b, 3, 0)), 'ordine e caos: cinque in fila');
  }

  GIOCHI.push({
    id: 'ordine-e-caos',
    nome: 'Ordine e caos',
    frase: 'Tutti e due mettono X e O. Ordine vuole cinque uguali in fila, Caos vuole impedirlo.',
    chips: ['2 giocatori', '10 minuti', 'ruoli diversi', 'combinatoria'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g class="matita" stroke-width="1.5"><path d="M25 10V80M48 10V80M71 10V80M94 10V80M10 25H110M10 48H110M10 71H110"/></g><g stroke-width="3" stroke-linecap="round" style="fill:none"><path class="c0" d="M30 30l13 13m0-13l-13 13M53 30l13 13m0-13l-13 13M76 30l13 13m0-13l-13 13"/><circle class="c1" cx="59" cy="60" r="7"/><circle class="c1" cx="36" cy="60" r="7"/></g></svg>`,
    regole: [
      'Il tavolo è 6 × 6. Blu è Ordine, Rosso è Caos.',
      'Al suo turno ognuno sceglie se mettere una X o una O, e la mette in una casella libera. Tutti e due possono usare entrambi i segni.',
      'Ordine vince se compaiono cinque (o più) segni uguali in fila: in orizzontale, verticale o diagonale.',
      'Caos vince se il tavolo si riempie senza cinque in fila.'
    ],
    perche: 'Poiché tutti e due usano gli stessi segni, ogni mossa può aiutare l\'avversario: il gioco è tutto nel guardare le file ancora "vive", cioè quelle dove cinque uguali sono ancora possibili, e contare quante ne restano. Caos cerca di rompere ogni fila con il segno sbagliato al momento giusto.',
    viewBox: '0 0 400 450',
    avvio(svg, ui) {
      const L = 60, O = 20;
      const b = Array.from({ length: N }, () => Array(N).fill(null));
      let p = 0, segno = 'X', finito = false;
      const griglia = S('g', { class: 'mano matita', 'stroke-width': 2.5 }, svg);
      for (let i = 0; i <= N; i++) {
        S('line', { x1: O, y1: O + i * L, x2: O + N * L, y2: O + i * L }, griglia);
        S('line', { x1: O + i * L, y1: O, x2: O + i * L, y2: O + N * L }, griglia);
      }
      const segni = S('g', { class: 'mano', 'stroke-width': 5, 'stroke-linecap': 'round', style: 'fill:none' }, svg);
      const tocchi = S('g', {}, svg), scelta = S('g', {}, svg);
      const disegnaSegno = (s, x, y, cls, par) => s === 'X'
        ? S('path', { d: `M${x - 15} ${y - 15}L${x + 15} ${y + 15}M${x + 15} ${y - 15}L${x - 15} ${y + 15}`, class: cls }, par)
        : S('circle', { cx: x, cy: y, r: 17, class: cls }, par);
      function sceltaSegno() {
        scelta.innerHTML = '';
        if (finito) return;
        ['X', 'O'].forEach((s, i) => {
          const x = 140 + i * 120, y = 412, g = S('g', {}, scelta), su = s === segno;
          S('rect', { x: x - 48, y: y - 26, width: 96, height: 52, rx: 14, class: su ? `c${p}` : 'matita', 'stroke-width': su ? 4 : 2, style: `fill:var(--${su ? (p ? 'p2-bg' : 'p1-bg') : 'sheet'})` }, g);
          disegnaSegno(s, x, y, 'inchiostro', S('g', { 'stroke-width': 4, 'stroke-linecap': 'round', style: 'fill:none' }, g));
          S('rect', { x: x - 48, y: y - 26, width: 96, height: 52, class: 'hit' }, g);
          mossa(g, `Usa il segno ${s}`, () => { segno = s; sceltaSegno(); });
        });
      }
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const x = O + c * L + L / 2, y = O + r * L + L / 2, g = S('g', {}, tocchi);
        S('circle', { cx: x, cy: y, r: 10, class: 'ghost' }, g);
        S('rect', { x: x - L / 2, y: y - L / 2, width: L, height: L, class: 'hit' }, g);
        mossa(g, `Casella fila ${r + 1}, colonna ${c + 1}`, () => {
          if (finito || b[r][c]) return;
          b[r][c] = segno; disegnaSegno(segno, x, y, 'c' + p, segni); g.remove();
          if (cinque(b, r, c)) { finito = true; sceltaSegno(); ui.fine(`Vince ${NOMI[0]}!`); return ui.dici(`Cinque ${segno} in fila: vince Ordine.`); }
          if (b.every(row => row.every(Boolean))) { finito = true; sceltaSegno(); ui.fine(`Vince ${NOMI[1]}!`); return ui.dici('Tavolo pieno senza cinque in fila: vince Caos.'); }
          p = 1 - p; ui.turno(p);
          ui.dici(p ? 'Caos: rompi le file.' : 'Ordine: cerca cinque in fila.');
          sceltaSegno();
        });
      }
      ui.dici('Ordine: scegli X o O, poi una casella.');
      sceltaSegno();
    }
  });
})();
