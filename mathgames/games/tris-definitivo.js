/* Tris definitivo (ultimate tic-tac-toe) */
(() => {
  const LINEE = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const riga = a => LINEE.find(([x, y, z]) => a[x] !== null && a[x] !== 'pari' && a[x] === a[y] && a[y] === a[z]) || null;
  const tris = a => { const l = riga(a); return l ? a[l[0]] : null; };
  console.assert(tris([1,1,1,null,0,0,null,null,null]) === 1 && tris(Array(9).fill(null)) === null && tris(['pari','pari','pari',0,0,1,1,1,0]) === null, 'tris: righe');
  // how promising a 3x3 board is for p: lines still open, worth more with two marks
  const conta = (a, p) => {
    let s = 0;
    for (const l of LINEE) {
      let io = 0, lui = 0;
      for (const i of l) { if (a[i] === p) io++; else if (a[i] !== null) { if (a[i] === 'pari') io = lui = 9; else lui++; } }
      if (!lui) s += io * io; else if (!io) s -= lui * lui;
    }
    return s;
  };
  const libere = (cell, big, dove) => (dove >= 0 ? [dove] : [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(b => big[b] === null)).flatMap(b => cell[b].flatMap((v, k) => v === null ? [[b, k]] : []));
  // value of the position after p plays [b, k], looking prof half-moves further (negamax with alpha-beta)
  function prova(cell, big, b, k, p, prof, a, z) {
    cell[b][k] = p;
    const w = tris(cell[b]); big[b] = w !== null ? w : cell[b].every(v => v !== null) ? 'pari' : null;
    let v;
    if (riga(big)) v = 1000 + prof;
    else if (big.every(x => x !== null)) v = 0;
    else if (!prof) { v = conta(big, p) * 12; for (let i = 0; i < 9; i++) if (big[i] === null) v += conta(cell[i], p); }
    else {
      let top = -Infinity, al = -z;
      for (const [bb, kk] of libere(cell, big, big[k] === null ? k : -1)) {
        top = Math.max(top, prova(cell, big, bb, kk, 1 - p, prof - 1, al, -a)); al = Math.max(al, top);
        if (al >= -a) break;
      }
      v = -top;
    }
    cell[b][k] = null; big[b] = null;
    return v;
  }

  GIOCHI.push({
    id: 'tris-definitivo',
    nome: 'Tris definitivo',
    frase: 'Un tris fatto di nove tris. Dove giochi tu decide dove gioca l\'altro.',
    chips: ['1 o 2 giocatori', '15 minuti', 'frattali', 'strategia'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g class="inchiostro" stroke-width="3" stroke-linecap="round"><path d="M47 5V85M73 5V85M20 32H100M20 58H100"/></g><g class="matita" stroke-width="1.5" style="stroke:var(--soft)"><path d="M29 8V29M38 8V29M23 15H44M23 22H44M82 34V55M91 34V55M76 41H97M76 48H97"/></g><g stroke-width="3" stroke-linecap="round" style="fill:none"><path class="c0" d="M52 37L68 53M68 37L52 53"/><circle class="c1" cx="34" cy="72" r="8"/></g></svg>`,
    regole: [
      'Il tavolo è un grande tris, e in ognuna delle sue nove caselle c\'è un piccolo tris. Blu gioca le X, Rosso le O.',
      'A turno si mette il proprio segno in una casellina. La prima mossa è libera; poi bisogna giocare nella scacchierina che corrisponde, sulla scacchiera grande, alla casellina appena giocata dall\'avversario.',
      'Chi fa tris in una scacchierina la conquista, e quella scacchierina è chiusa. Se vieni mandato in una scacchierina chiusa (o piena), puoi giocare in qualsiasi scacchierina aperta.',
      'Vince chi conquista tre scacchierine allineate.',
      'Sullo schermo: le scacchierine dove puoi giocare sono colorate; passando su una casellina, un riquadro tratteggiato mostra dove manderai l\'avversario.'
    ],
    perche: 'È un gioco frattale: lo stesso tris si ripete dentro sé stesso, e ogni mossa conta su due scale insieme. Una mossa ottima nella scacchierina piccola (prendere il centro) può essere un regalo nella grande, perché manda l\'avversario dove vuole lui. Pensa in grande, gioca in piccolo.',
    viewBox: '0 0 400 400',
    avvio(svg, ui) {
      const B = 124, O = 14, c = 36, pad = 8;               // big cell, offset, small cell, inner padding
      const cell = Array.from({ length: 9 }, () => Array(9).fill(null)), big = Array(9).fill(null);
      let p = 0, dove = -1, finito = false, ultima = null, vinta = null;
      const bx = b => O + (b % 3) * B, by = b => O + Math.floor(b / 3) * B;
      const X0 = b => bx(b) + pad, Y0 = b => by(b) + pad;
      const zone = S('g', {}, svg), piccole = S('g', { class: 'mano', 'stroke-width': 1.5, 'stroke-linecap': 'round', style: 'stroke:color-mix(in oklch,var(--soft) 45%,transparent)' }, svg);
      const segni = S('g', { class: 'mano', 'stroke-linecap': 'round', style: 'fill:none' }, svg);
      const chiuse = S('g', {}, svg), invio = S('g', {}, svg);
      const grande = S('g', { class: 'mano inchiostro', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      const tocchi = S('g', {}, svg);
      for (const i of [1, 2]) {
        S('line', { x1: O + i * B, y1: O + 4, x2: O + i * B, y2: O + 3 * B - 4 }, grande);
        S('line', { x1: O + 4, y1: O + i * B, x2: O + 3 * B - 4, y2: O + i * B }, grande);
      }
      for (let b = 0; b < 9; b++) for (const i of [1, 2]) {
        S('line', { x1: X0(b) + i * c, y1: Y0(b) + 4, x2: X0(b) + i * c, y2: Y0(b) + 3 * c - 4 }, piccole);
        S('line', { x1: X0(b) + 4, y1: Y0(b) + i * c, x2: X0(b) + 3 * c - 4, y2: Y0(b) + i * c }, piccole);
      }
      const segno = (cx, cy, r, q, w, par, cls = 'c' + q) => q === 0
        ? S('path', { d: `M${cx - r} ${cy - r}L${cx + r} ${cy + r}M${cx + r} ${cy - r}L${cx - r} ${cy + r}`, class: cls, 'stroke-width': w, style: 'fill:none', 'stroke-linecap': 'round' }, par)
        : S('circle', { cx, cy, r: r * 1.1, class: cls, 'stroke-width': w, style: 'fill:none' }, par);
      const aperta = b => big[b] === null;
      const giocabile = b => !finito && aperta(b) && (dove === -1 || dove === b);
      // where a move in small cell k would send the opponent: board k, or anywhere if k is closed
      const mostraInvio = k => {
        invio.innerHTML = '';
        if (k === null) return;
        for (let b = 0; b < 9; b++) if (aperta(b) && (aperta(k) ? b === k : true))
          S('rect', { x: bx(b) + 5, y: by(b) + 5, width: B - 10, height: B - 10, rx: 10, style: `fill:none;stroke:var(--p${2 - p})`, 'stroke-width': 3, 'stroke-dasharray': '7 6' }, invio);
      };
      function disegna() {
        zone.innerHTML = ''; tocchi.innerHTML = ''; chiuse.innerHTML = ''; invio.innerHTML = '';
        for (let b = 0; b < 9; b++) {
          if (giocabile(b)) S('rect', { x: bx(b) + 4, y: by(b) + 4, width: B - 8, height: B - 8, rx: 10, class: 'bg' + p, style: `stroke:var(--p${p + 1})`, 'stroke-width': 3 }, zone);
          // closed boards: the small marks fade under a big one (or a grey "=" for a full board)
          if (!aperta(b)) {
            S('rect', { x: bx(b) + 4, y: by(b) + 4, width: B - 8, height: B - 8, rx: 10, style: 'fill:var(--sheet);opacity:.78' }, chiuse);
            if (big[b] === 'pari') S('path', { d: `M${bx(b) + 40} ${by(b) + 54}h44M${bx(b) + 40} ${by(b) + 70}h44`, class: 'mano', style: 'stroke:var(--soft)', 'stroke-width': 6, 'stroke-linecap': 'round' }, chiuse);
            else segno(bx(b) + B / 2, by(b) + B / 2, 36, big[b], 10, chiuse, 'mano c' + big[b]);
          }
        }
        if (ultima) { const [b, k] = ultima; S('rect', { x: X0(b) + (k % 3) * c + 2, y: Y0(b) + Math.floor(k / 3) * c + 2, width: c - 4, height: c - 4, rx: 5, style: `fill:none;stroke:var(--p${cell[b][k] + 1})`, 'stroke-width': 2.5 }, zone); }
        if (vinta) { const [a, , z] = vinta; S('line', { x1: bx(a) + B / 2, y1: by(a) + B / 2, x2: bx(z) + B / 2, y2: by(z) + B / 2, class: 'c' + big[a], 'stroke-width': 12, 'stroke-linecap': 'round', style: 'opacity:.6' }, chiuse); }
        for (let b = 0; b < 9; b++) if (giocabile(b)) for (let k = 0; k < 9; k++) {
          if (cell[b][k] !== null) continue;
          const x = X0(b) + (k % 3) * c, y = Y0(b) + Math.floor(k / 3) * c, g = S('g', {}, tocchi);
          segno(x + c / 2, y + c / 2, 9, p, 3.5, g, 'ghost');
          S('rect', { x: x + 1, y: y + 1, width: c - 2, height: c - 2, class: 'hit' }, g);
          mossa(g, `Scacchierina ${nomeB[b]}, casellina ${nomeB[k]}`, () => gioca(b, k));
          g.addEventListener('pointerenter', () => mostraInvio(k)); g.addEventListener('focus', () => mostraInvio(k));
          g.addEventListener('pointerleave', () => mostraInvio(null)); g.addEventListener('blur', () => mostraInvio(null));
        }
      }
      const nomeB = ['in alto a sinistra','in alto al centro','in alto a destra','al centro a sinistra','al centro','al centro a destra','in basso a sinistra','in basso al centro','in basso a destra'];
      function gioca(b, k) {
        cell[b][k] = p; ultima = [b, k];
        segno(X0(b) + (k % 3) * c + c / 2, Y0(b) + Math.floor(k / 3) * c + c / 2, 10, p, 4, segni, 'mano c' + p);
        const w = tris(cell[b]);
        if (w !== null) big[b] = w;
        else if (cell[b].every(v => v !== null)) big[b] = 'pari';
        vinta = riga(big);
        if (vinta) { finito = true; disegna(); ui.fine(`Vince ${NOMI[big[vinta[0]]]}!`); return ui.dici(`${NOMI[big[vinta[0]]]} ha allineato tre scacchierine.`); }
        if (big.every(v => v !== null)) { finito = true; disegna(); ui.fine('Pareggio!'); return ui.dici('Tutte le scacchierine sono chiuse, nessun tris grande.'); }
        p = 1 - p; dove = aperta(k) ? k : -1;
        ui.turno(p);
        ui.dici((w !== null ? `${NOMI[w]} conquista la scacchierina ${nomeB[b]}. ` : '') + (dove === -1 ? 'Scacchierina chiusa: puoi giocare dove vuoi.' : `Gioca nella scacchierina ${nomeB[k]}.`));
        disegna();
      }
      ui.dici('Prima mossa: libera, dove vuoi. Passando su una casellina vedi dove manderai l\'avversario.');
      disegna();
      return facile => gioca(...migliore(libere(cell, big, dove), ([b, k]) => prova(cell, big, b, k, p, 3, -Infinity, Infinity), facile));
    }
  });
})();
