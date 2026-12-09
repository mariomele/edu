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

  GIOCHI.push({
    id: 'neutrone',
    nome: 'Neutrone',
    frase: 'Spingi la pallina grigia verso casa tua. Ogni pezzo corre fino a sbattere.',
    chips: ['2 giocatori', '10 minuti', 'strategia', 'blocchi'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g class="matita" stroke-width="2"><rect x="20" y="5" width="80" height="80"/><path d="M36 5V85M52 5V85M68 5V85M84 5V85M20 21H100M20 37H100M20 53H100M20 69H100"/></g><g stroke-width="4" style="fill:none">${[28,44,60,76,92].map(x=>`<circle class="c1" cx="${x}" cy="13" r="5"/><circle class="c0" cx="${x}" cy="77" r="5"/>`).join('')}</g><circle cx="60" cy="45" r="6" style="fill:var(--soft)"/></svg>`,
    regole: [
      'Blu ha cinque pezzi in basso, Rosso cinque in alto, il neutrone (grigio) sta al centro.',
      'Ogni pezzo si muove in linea retta, anche in diagonale, e corre finché non sbatte contro un bordo o un altro pezzo: non può fermarsi prima.',
      'Al tuo turno muovi prima il neutrone, poi uno dei tuoi pezzi. Solo alla prima mossa di Blu si muove soltanto un pezzo.',
      'Se il neutrone arriva sulla tua riga di casa vinci, chiunque l\'abbia portato lì. Se al tuo turno il neutrone è bloccato, perdi.'
    ],
    perche: 'Ogni mossa ha pochissime scelte, al massimo otto direzioni, ma ogni pezzo cambia dove potranno fermarsi tutti gli altri. Si gioca guardando avanti di due mezze mosse: dove lascio il neutrone, dove può spingerlo l\'altro, e quali muri gli costruisco intorno.',
    viewBox: '0 0 400 400',
    avvio(svg, ui) {
      const L = 72, O = 20, X = c => O + c * L + L / 2;
      // row 0 = Rosso's home (top), row 4 = Blu's home (bottom)
      const b = Array.from({ length: N }, (_, r) => Array(N).fill(r === 0 ? 1 : r === 4 ? 0 : null));
      b[2][2] = 'n';
      const CASA = [4, 0];
      let p = 0, fase = 'pezzo', scelto = null, finito = false; // first move: piece only

      const griglia = S('g', { class: 'mano matita', 'stroke-width': 3 }, svg);
      for (let i = 0; i <= N; i++) {
        S('line', { x1: O, y1: O + i * L, x2: O + N * L, y2: O + i * L }, griglia);
        S('line', { x1: O + i * L, y1: O, x2: O + i * L, y2: O + N * L }, griglia);
      }
      S('rect', { x: O + 3, y: O + 4 * L + 3, width: N * L - 6, height: L - 6, class: 'bg0' }, svg).style.opacity = .5;
      S('rect', { x: O + 3, y: O + 3, width: N * L - 6, height: L - 6, class: 'bg1' }, svg).style.opacity = .5;
      const pezzi = S('g', { class: 'mano' }, svg);
      const mete = S('g', {}, svg);

      const nomeCasa = (r, c) => `fila ${N - r}, colonna ${'ABCDE'[c]}`;
      function disegna() {
        pezzi.innerHTML = ''; mete.innerHTML = '';
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
          const v = b[r][c]; if (v === null) continue;
          const g = S('g', {}, pezzi);
          if (v === 'n') S('circle', { cx: X(c), cy: X(r), r: 20, style: 'fill:var(--soft)' }, g);
          else S('circle', { cx: X(c), cy: X(r), r: 22, class: 'c' + v, 'stroke-width': 6, style: `fill:var(--${v ? 'p2' : 'p1'}-bg)` }, g);
          if (scelto && scelto[0] === r && scelto[1] === c) S('circle', { cx: X(c), cy: X(r), r: 31, class: 'inchiostro', style: 'fill:none', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, g);
          if (finito) continue;
          const mio = fase === 'neutrone' ? v === 'n' : v === p;
          if (mio && arrivi(b, r, c).length) {
            const h = S('g', {}, mete);
            S('circle', { cx: X(c), cy: X(r), r: 30, class: 'hit' }, h);
            mossa(h, `${v === 'n' ? 'Neutrone' : 'Pezzo ' + NOMI[v]}, ${nomeCasa(r, c)}`, () => { scelto = [r, c]; disegna(); });
          }
        }
        if (scelto && !finito) for (const [r, c] of arrivi(b, ...scelto)) {
          const h = S('g', {}, mete);
          S('circle', { cx: X(c), cy: X(r), r: 12, class: 'ghost', style: 'opacity:.45' }, h);
          S('rect', { x: X(c) - L / 2, y: X(r) - L / 2, width: L, height: L, class: 'hit' }, h);
          mossa(h, `Sposta qui: ${nomeCasa(r, c)}`, () => muovi(r, c));
        }
      }
      function muovi(r, c) {
        const [sr, sc] = scelto, v = b[sr][sc];
        b[r][c] = v; b[sr][sc] = null; scelto = null;
        if (v === 'n' && (r === 0 || r === 4)) return chiudi(r === 4 ? 0 : 1, `Il neutrone è arrivato a casa di ${NOMI[r === 4 ? 0 : 1]}.`);
        if (fase === 'neutrone') { fase = 'pezzo'; ui.dici(`Ora muovi uno dei tuoi pezzi.`); return disegna(); }
        p = 1 - p; fase = 'neutrone'; ui.turno(p);
        const [nr, nc] = trova('n');
        if (!arrivi(b, nr, nc).length) return chiudi(1 - p, `Il neutrone è bloccato: ${NOMI[p]} non può muoverlo.`);
        ui.dici('Prima muovi il neutrone.');
        disegna();
      }
      function trova(v) { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (b[r][c] === v) return [r, c]; }
      function chiudi(w, perche) { finito = true; ui.fine(`Vince ${NOMI[w]}!`); ui.dici(perche); disegna(); }
      ui.dici('Prima mossa: Blu muove solo un pezzo.');
      disegna();
    }
  });
})();
