/* Neutrone (Neutron) · Robert A. Kraus Schmittberger, 1978 */
(() => {
  const N = 5, D = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  // a piece slides like a queen and must go as far as it can: one destination per direction
  const arrivi = (b, r, c) => D.map(([dr, dc]) => {
    let rr = r, cc = c;
    while (b[rr + dr]?.[cc + dc] === null) { rr += dr; cc += dc; }
    return rr === r && cc === c ? null : [rr, cc];
  }).filter(Boolean);
  const t = [[null,null,null],[null,'n',0],[null,null,null]];
  console.assert(JSON.stringify(arrivi(t, 1, 1).sort()) === JSON.stringify([[0,0],[0,1],[0,2],[1,0],[2,0],[2,1],[2,2]].sort()), 'neutrone: scivola fino in fondo');
  const tutti = (b, v) => b.flatMap((row, r) => row.flatMap((x, c) => x === v ? [[r, c]] : []));
  const sposta = (b, [r, c], [rr, cc]) => { b[rr][cc] = b[r][c]; b[r][c] = null; };
  const casa = p => p ? 0 : N - 1;
  // every move of one of p's pieces: [from, to]
  const spinte = (b, p) => tutti(b, p).flatMap(da => arrivi(b, ...da).map(a => [da, a]));
  // p to move, neutron first: 1 wins, -1 loses, 0 unknown, looking prof whole turns ahead
  function esito(b, p, prof) {
    const n = tutti(b, 'n')[0], vie = arrivi(b, ...n);
    if (!vie.length) return -1;
    if (vie.some(([r]) => r === casa(p))) return 1;
    const buone = vie.filter(([r]) => r !== casa(1 - p));
    if (!buone.length) return -1;
    if (!prof) return 0;
    let top = -1;
    for (const v of buone) {
      sposta(b, n, v);
      for (const [da, a] of spinte(b, p)) { sposta(b, da, a); top = Math.max(top, -esito(b, 1 - p, prof - 1)); sposta(b, a, da); if (top === 1) break; }
      sposta(b, v, n);
      if (top === 1) break;
    }
    return top;
  }

  GIOCHI.push({
    id: 'neutrone',
    nome: 'Neutrone',
    frase: 'Spingi la pallina grigia verso casa tua. Ogni pezzo corre fino a sbattere.',
    chips: ['1 o 2 giocatori', '10 minuti', 'strategia', 'blocchi'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g class="matita" stroke-width="2"><rect x="20" y="5" width="80" height="80"/><path d="M36 5V85M52 5V85M68 5V85M84 5V85M20 21H100M20 37H100M20 53H100M20 69H100"/></g><g stroke-width="4" style="fill:none">${[28,44,60,76,92].map(x=>`<circle class="c1" cx="${x}" cy="13" r="5"/><circle class="c0" cx="${x}" cy="77" r="5"/>`).join('')}</g><circle cx="60" cy="45" r="6" style="fill:var(--soft)"/></svg>`,
    regole: [
      'Blu ha cinque pezzi in basso, Rosso cinque in alto, il neutrone (grigio) sta al centro.',
      'Ogni pezzo si muove in linea retta, anche in diagonale, e corre finché non sbatte contro un bordo o un altro pezzo: non può fermarsi prima.',
      'Al tuo turno muovi prima il neutrone, poi uno dei tuoi pezzi. Solo alla prima mossa di Blu si muove soltanto un pezzo.',
      'Se il neutrone arriva sulla tua riga di casa vinci, chiunque l\'abbia portato lì. Se al tuo turno il neutrone è bloccato, perdi.'
    ],
    perche: 'Ogni mossa ha pochissime scelte, al massimo otto direzioni, ma ogni pezzo cambia dove potranno fermarsi tutti gli altri. Si gioca guardando avanti di due mezze mosse: dove lascio il neutrone, dove può spingerlo l\'altro, e quali muri gli costruisco intorno.',
    viewBox: '0 0 400 470',
    avvio(svg, ui) {
      const L = 68, OX = 30, OY = 34, X = c => OX + c * L + L / 2, Y = r => OY + r * L + L / 2;
      // row 0 = Rosso's home (top), row 4 = Blu's home (bottom)
      const b = Array.from({ length: N }, (_, r) => Array(N).fill(r === 0 ? 1 : r === 4 ? 0 : null));
      b[2][2] = 'n';
      let p = 0, fase = 'pezzo', scelto = null, finito = false, primo = true, scie = [];
      const fondo = S('g', {}, svg), tracce = S('g', {}, svg), pezzi = S('g', {}, svg), mete = S('g', {}, svg), sotto = S('g', {}, svg);
      function base() {
        fondo.innerHTML = '';
        S('rect', { x: OX + 3, y: OY + 4 * L + 3, width: N * L - 6, height: L - 6, rx: 6, class: 'bg0' }, fondo);
        S('rect', { x: OX + 3, y: OY + 3, width: N * L - 6, height: L - 6, rx: 6, class: 'bg1' }, fondo);
        const g = S('g', { class: 'mano matita', 'stroke-width': 2 }, fondo);
        for (let i = 1; i < N; i++) {
          S('line', { x1: OX, y1: OY + i * L, x2: OX + N * L, y2: OY + i * L }, g);
          S('line', { x1: OX + i * L, y1: OY, x2: OX + i * L, y2: OY + N * L }, g);
        }
        S('rect', { x: OX, y: OY, width: N * L, height: N * L, rx: 6, class: 'mano inchiostro', 'stroke-width': 3, style: 'fill:none' }, fondo);
        S('text', { x: 200, y: 20, class: 'scritta c1', 'font-size': 18 }, fondo).textContent = `casa di ${NOMI[1]}`;
        S('text', { x: 200, y: OY + N * L + 20, class: 'scritta c0', 'font-size': 18 }, fondo).textContent = `casa di ${NOMI[0]}`;
      }
      const atomo = (x, y, g) => {
        S('circle', { cx: x, cy: y, r: 13, style: 'fill:var(--soft)' }, g);
        for (const a of [-35, 35, 90]) S('ellipse', { cx: x, cy: y, rx: 25, ry: 9, transform: `rotate(${a} ${x} ${y})`, style: 'fill:none;stroke:var(--soft)', 'stroke-width': 1.8 }, g);
      };
      const nomeCasa = (r, c) => `fila ${N - r}, colonna ${'ABCDE'[c]}`;
      function disegna() {
        base();
        pezzi.innerHTML = ''; mete.innerHTML = ''; tracce.innerHTML = ''; sotto.innerHTML = '';
        // the moves of the last turn stay as faint dashed trails
        for (const [[r1, c1], [r2, c2], v] of scie) S('line', { x1: X(c1), y1: Y(r1), x2: X(c2), y2: Y(r2), style: `stroke:var(--${v === 'n' ? 'soft' : 'p' + (v + 1)});opacity:.5`, 'stroke-width': 3, 'stroke-dasharray': '3 7', 'stroke-linecap': 'round' }, tracce);
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
          const v = b[r][c]; if (v === null) continue;
          const g = S('g', {}, pezzi), su = scelto && scelto[0] === r && scelto[1] === c;
          const mio = !finito && (fase === 'neutrone' ? v === 'n' : v === p) && arrivi(b, r, c).length;
          if (mio) S('circle', { cx: X(c), cy: Y(r), r: 30, style: `fill:none;stroke:var(--${v === 'n' ? 'ink' : 'p' + (p + 1)});opacity:${su ? 1 : .35}`, 'stroke-width': su ? 3.5 : 2.5, 'stroke-dasharray': su ? '' : '5 5' }, g);
          if (v === 'n') atomo(X(c), Y(r), g);
          else S('circle', { cx: X(c), cy: Y(r), r: 21, class: 'mano c' + v, 'stroke-width': 6, style: `fill:var(--${v ? 'p2' : 'p1'}-bg)` }, g);
          if (mio && fase === 'pezzo') {
            const h = S('g', {}, mete);
            S('circle', { cx: X(c), cy: Y(r), r: 32, class: 'hit' }, h);
            mossa(h, `Pezzo di ${NOMI[v]}, ${nomeCasa(r, c)}`, () => { scelto = [r, c]; ui.dici('Ora tocca dove deve arrivare.'); disegna(); });
          }
        }
        if (scelto && !finito) {
          const [sr, sc] = scelto, neutrone = b[sr][sc] === 'n';
          for (const [r, c] of arrivi(b, sr, sc)) {
            const h = S('g', {}, mete);
            S('line', { x1: X(sc), y1: Y(sr), x2: X(c), y2: Y(r), class: 'ghost', 'stroke-width': 3, 'stroke-dasharray': '2 6', 'stroke-linecap': 'round', style: 'opacity:.6;fill:none' }, h);
            S('circle', { cx: X(c), cy: Y(r), r: 12, class: 'ghost', style: 'opacity:.55' }, h);
            // the neutron on a home row ends the game: say who it makes win
            let esito = '';
            if (neutrone && (r === 0 || r === 4)) {
              const chi = r === 4 ? 0 : 1; esito = chi === p ? 'vinci' : 'perdi';
              S('text', { x: X(c), y: Y(r) + 27, class: 'scritta c' + chi, 'font-size': 16 }, h).textContent = esito + '!';
            }
            S('rect', { x: X(c) - L / 2, y: Y(r) - L / 2, width: L, height: L, class: 'hit' }, h);
            mossa(h, `Sposta qui: ${nomeCasa(r, c)}${esito ? ', ' + esito : ''}`, () => muovi(r, c));
          }
        }
        // the two steps of a turn
        const passi = primo ? [['solo un tuo pezzo', true]] : [['1 · il neutrone', fase === 'neutrone'], ['2 · un tuo pezzo', fase === 'pezzo']];
        passi.forEach(([t, su], i) => {
          const w = 150, x = 200 + (i - (passi.length - 1) / 2) * (w + 14);
          S('rect', { x: x - w / 2, y: 418, width: w, height: 40, rx: 20, class: 'mano', 'stroke-width': su ? 3 : 2, style: `fill:var(--${su && !finito ? (p ? 'p2-bg' : 'p1-bg') : 'sheet'});stroke:var(--${su && !finito ? 'p' + (p + 1) : 'line'})` }, sotto);
          S('text', { x, y: 439, class: 'scritta', 'font-size': 18, style: `fill:var(--${su && !finito ? 'ink' : 'soft'})` }, sotto).textContent = t;
        });
      }
      function muovi(r, c) {
        const [sr, sc] = scelto, v = b[sr][sc];
        b[r][c] = v; b[sr][sc] = null; scelto = null;
        if (fase === 'neutrone' || primo) scie = [];
        scie.push([[sr, sc], [r, c], v]);
        if (v === 'n' && (r === 0 || r === 4)) return chiudi(r === 4 ? 0 : 1, `Il neutrone è arrivato a casa di ${NOMI[r === 4 ? 0 : 1]}.`);
        if (fase === 'neutrone') { fase = 'pezzo'; ui.dici('Ora muovi uno dei tuoi pezzi: tocca il pezzo, poi dove arriva.'); return disegna(); }
        p = 1 - p; fase = 'neutrone'; primo = false; ui.turno(p);
        const n = trova('n');
        if (!arrivi(b, ...n).length) return chiudi(1 - p, `Il neutrone è bloccato: ${NOMI[p]} non può muoverlo.`);
        scelto = n;   // only one neutron: it is already picked
        ui.dici('Prima il neutrone: tocca dove deve arrivare.');
        disegna();
      }
      function trova(v) { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (b[r][c] === v) return [r, c]; }
      function chiudi(w, perche) { finito = true; ui.fine(`Vince ${NOMI[w]}!`); ui.dici(perche); disegna(); }
      ui.dici(`Prima mossa: ${NOMI[0]} muove solo un pezzo. Tocca un tuo pezzo, poi dove arriva.`);
      disegna();
      let piano = null;                            // the piece move chosen together with the neutron's
      return facile => {
        if (fase === 'neutrone') {
          const n = trova('n'), turni = arrivi(b, ...n).flatMap(v => {
            if (v[0] === 0 || v[0] === N - 1) return [[v, null]];
            sposta(b, n, v); const l = spinte(b, p).map(m => [v, m]); sposta(b, v, n); return l;
          });
          const [v, m] = migliore(turni, ([v, m]) => {
            if (!m) return v[0] === casa(p) ? 2 : -2;
            sposta(b, n, v); sposta(b, ...m);
            const e = -esito(b, 1 - p, 1);
            sposta(b, m[1], m[0]); sposta(b, v, n);
            return e;
          }, facile);
          piano = m; scelto = n; return muovi(...v);
        }
        const [da, a] = piano || migliore(spinte(b, p), () => 0);
        piano = null; scelto = da; muovi(...a);
      };
    }
  });
})();
