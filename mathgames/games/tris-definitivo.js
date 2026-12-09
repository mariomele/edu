/* Tris definitivo (ultimate tic-tac-toe) */
(() => {
  const LINEE = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const tris = a => { for (const [x, y, z] of LINEE) if (a[x] !== null && a[x] !== 'pari' && a[x] === a[y] && a[y] === a[z]) return a[x]; return null; };
  console.assert(tris([1,1,1,null,0,0,null,null,null]) === 1 && tris(Array(9).fill(null)) === null && tris(['pari','pari','pari',0,0,1,1,1,0]) === null, 'tris: righe');

  GIOCHI.push({
    id: 'tris-definitivo',
    nome: 'Tris definitivo',
    frase: 'Un tris fatto di nove tris. Dove giochi tu decide dove gioca l\'altro.',
    chips: ['2 giocatori', '15 minuti', 'frattali', 'strategia'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g class="inchiostro" stroke-width="3" stroke-linecap="round"><path d="M47 5V85M73 5V85M20 32H100M20 58H100"/></g><g class="matita" stroke-width="1.5" style="stroke:var(--soft)"><path d="M29 8V29M38 8V29M23 15H44M23 22H44M82 34V55M91 34V55M76 41H97M76 48H97"/></g><g stroke-width="3" stroke-linecap="round" style="fill:none"><path class="c0" d="M52 37L68 53M68 37L52 53"/><circle class="c1" cx="34" cy="72" r="8"/></g></svg>`,
    regole: [
      'Il tavolo è un grande tris, e in ognuna delle sue nove caselle c\'è un piccolo tris. Blu gioca le X, Rosso le O.',
      'A turno si mette il proprio segno in una casellina. La prima mossa è libera; poi bisogna giocare nella scacchierina che corrisponde, sulla scacchiera grande, alla casellina appena giocata dall\'avversario.',
      'Chi fa tris in una scacchierina la conquista, e quella scacchierina è chiusa. Se vieni mandato in una scacchierina chiusa (o piena), puoi giocare in qualsiasi scacchierina aperta.',
      'Vince chi conquista tre scacchierine allineate.'
    ],
    perche: 'È un gioco frattale: lo stesso tris si ripete dentro sé stesso, e ogni mossa conta su due scale insieme. Una mossa ottima nella scacchierina piccola (prendere il centro) può essere un regalo nella grande, perché manda l\'avversario dove vuole lui. Pensa in grande, gioca in piccolo.',
    viewBox: '0 0 400 400',
    avvio(svg, ui) {
      const B = 124, O = 14, c = 36, pad = 8;               // big cell, offset, small cell, inner padding
      const cell = Array.from({ length: 9 }, () => Array(9).fill(null)), big = Array(9).fill(null);
      let p = 0, dove = -1, finito = false;
      const zone = S('g', {}, svg);
      const segni = S('g', { class: 'mano', 'stroke-width': 4, 'stroke-linecap': 'round', style: 'fill:none' }, svg);
      const grande = S('g', { class: 'mano inchiostro', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      const piccole = S('g', { class: 'mano', 'stroke-width': 2, 'stroke-linecap': 'round', style: 'stroke:var(--soft)' }, svg);
      const tocchi = S('g', {}, svg);
      for (const i of [1, 2]) {
        S('line', { x1: O + i * B, y1: O + 4, x2: O + i * B, y2: O + 3 * B - 4 }, grande);
        S('line', { x1: O + 4, y1: O + i * B, x2: O + 3 * B - 4, y2: O + i * B }, grande);
      }
      const X0 = b => O + (b % 3) * B + pad, Y0 = b => O + Math.floor(b / 3) * B + pad;
      for (let b = 0; b < 9; b++) for (const i of [1, 2]) {
        S('line', { x1: X0(b) + i * c, y1: Y0(b) + 3, x2: X0(b) + i * c, y2: Y0(b) + 3 * c - 3 }, piccole);
        S('line', { x1: X0(b) + 3, y1: Y0(b) + i * c, x2: X0(b) + 3 * c - 3, y2: Y0(b) + i * c }, piccole);
      }
      function segno(cx, cy, r, q, w) {
        if (q === 0) S('path', { d: `M${cx - r} ${cy - r}L${cx + r} ${cy + r}M${cx + r} ${cy - r}L${cx - r} ${cy + r}`, class: 'c0', 'stroke-width': w }, segni);
        else S('circle', { cx, cy, r: r * 1.1, class: 'c1', 'stroke-width': w }, segni);
      }
      const aperta = b => big[b] === null;
      function evidenzia() {
        zone.innerHTML = '';
        if (finito) return;
        for (let b = 0; b < 9; b++) if (aperta(b) && (dove === -1 || dove === b))
          S('rect', { x: O + (b % 3) * B + 3, y: O + Math.floor(b / 3) * B + 3, width: B - 6, height: B - 6, rx: 8, class: 'bg' + p }, zone);
      }
      const nomeB = ['in alto a sinistra','in alto al centro','in alto a destra','al centro a sinistra','al centro','al centro a destra','in basso a sinistra','in basso al centro','in basso a destra'];
      for (let b = 0; b < 9; b++) for (let k = 0; k < 9; k++) {
        const x = X0(b) + (k % 3) * c, y = Y0(b) + Math.floor(k / 3) * c;
        const g = S('g', {}, tocchi);
        S('rect', { x: x + 2, y: y + 2, width: c - 4, height: c - 4, class: 'hit' }, g);
        mossa(g, `Scacchierina ${nomeB[b]}, casellina ${nomeB[k]}`, () => {
          if (finito || cell[b][k] !== null || !aperta(b) || (dove !== -1 && dove !== b)) return;
          cell[b][k] = p; segno(x + c / 2, y + c / 2, 10, p, 4); g.remove();
          const w = tris(cell[b]);
          if (w !== null) { big[b] = w; segno(O + (b % 3) * B + B / 2, O + Math.floor(b / 3) * B + B / 2, 40, w, 9); }
          else if (cell[b].every(v => v !== null)) big[b] = 'pari';
          const W = tris(big);
          if (W !== null) { finito = true; evidenzia(); ui.fine(`Vince ${NOMI[W]}!`); return ui.dici(`${NOMI[W]} ha allineato tre scacchierine.`); }
          if (big.every(v => v !== null)) { finito = true; evidenzia(); ui.fine('Pareggio!'); return ui.dici('Tutte le scacchierine sono chiuse, nessun tris grande.'); }
          p = 1 - p; dove = aperta(k) ? k : -1;
          ui.turno(p);
          ui.dici(dove === -1 ? 'Scacchierina chiusa: puoi giocare dove vuoi.' : `Gioca nella scacchierina ${nomeB[k]}.`);
          evidenzia();
        });
      }
      ui.dici('Prima mossa: libera, dove vuoi.');
      evidenzia();
    }
  });
})();
