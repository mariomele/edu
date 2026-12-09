/* Quadratini (dots and boxes) · Édouard Lucas, 1889 */
GIOCHI.push({
  id: 'quadratini',
  nome: 'Quadratini',
  frase: 'Unisci due puntini. Chi chiude un quadrato lo firma e gioca ancora.',
  chips: ['2 giocatori', '10 minuti', 'strategia', 'parità'],
  disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g stroke-linecap="round" stroke-width="4"><path class="c0" d="M20 15H60M20 15V55"/><path class="c1" d="M60 15V55M20 55H60M60 55H100"/></g><text class="scritta c1" x="40" y="35" font-size="26">R</text><g class="inchiostro">${[20,60,100].flatMap(x=>[15,55].map(y=>`<circle cx="${x}" cy="${y}" r="4"/>`)).join('')}</g></svg>`,
  regole: [
    'A turno, unisci due puntini vicini con una riga, in orizzontale o in verticale.',
    'Se la tua riga chiude il quarto lato di un quadratino, il quadratino è tuo: lo firmi e giochi di nuovo.',
    'Quando tutti i quadratini sono chiusi, vince chi ne ha di più.'
  ],
  perche: 'Sembra un gioco di fortuna, ma a fine partita tutto si decide sulle "catene" di quadratini: a volte conviene regalarne due all\'avversario per costringerlo ad aprirti la catena più lunga. Contare quante catene lunghe ci sono, pari o dispari, ti dice chi ha il controllo.',
  viewBox: '0 0 400 400',
  avvio(svg, ui) {
    const N = 4, P = 80, O = 40;                 // boxes per side, spacing, offset
    const linee = S('g', { class: 'mano', 'stroke-linecap': 'round', 'stroke-width': 6 }, svg);
    const firme = S('g', {}, svg);
    const tocchi = S('g', {}, svg);
    S('g', { class: 'inchiostro' }, svg).innerHTML = Array.from({ length: (N + 1) ** 2 }, (_, i) => `<circle cx="${O + (i % (N + 1)) * P}" cy="${O + Math.floor(i / (N + 1)) * P}" r="6"/>`).join('');

    const h = Array.from({ length: N + 1 }, () => Array(N).fill(null)); // h[r][c]
    const v = Array.from({ length: N }, () => Array(N + 1).fill(null)); // v[r][c]
    const box = Array.from({ length: N }, () => Array(N).fill(null));
    const pt = [0, 0];
    let p = 0, mosse = 0;

    const chiuso = (r, c) => r >= 0 && c >= 0 && r < N && c < N && box[r][c] === null &&
      h[r][c] !== null && h[r + 1][c] !== null && v[r][c] !== null && v[r][c + 1] !== null;

    function lato(tipo, r, c) {
      const [x1, y1, x2, y2] = tipo === 'h'
        ? [O + c * P, O + r * P, O + (c + 1) * P, O + r * P]
        : [O + c * P, O + r * P, O + c * P, O + (r + 1) * P];
      const g = S('g', {}, tocchi);
      S('line', { x1, y1, x2, y2, class: 'ghost', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
      S('line', { x1, y1, x2, y2, class: 'hit', 'stroke-width': 26 }, g);
      mossa(g, `Riga ${tipo === 'h' ? 'orizzontale' : 'verticale'}, fila ${r + 1}, colonna ${c + 1}`, () => {
        const arr = tipo === 'h' ? h : v;
        if (arr[r][c] !== null || mosse === 2 * N * (N + 1)) return;
        arr[r][c] = p; mosse++;
        S('line', { x1, y1, x2, y2, class: 'c' + p }, linee);
        g.remove();
        const vicini = tipo === 'h' ? [[r - 1, c], [r, c]] : [[r, c - 1], [r, c]];
        let fatti = 0;
        for (const [br, bc] of vicini) if (chiuso(br, bc)) {
          box[br][bc] = p; pt[p]++; fatti++;
          S('rect', { x: O + bc * P + 10, y: O + br * P + 10, width: P - 20, height: P - 20, rx: 6, class: 'bg' + p }, firme);
          S('text', { x: O + bc * P + P / 2, y: O + br * P + P / 2, class: 'scritta c' + p, 'font-size': 44 }, firme).textContent = NOMI[p][0];
        }
        ui.punti(pt);
        if (pt[0] + pt[1] === N * N) {
          ui.fine(pt[0] === pt[1] ? 'Pareggio!' : `Vince ${NOMI[pt[0] > pt[1] ? 0 : 1]}!`);
          ui.dici(`${pt[0]} a ${pt[1]}.`);
          return;
        }
        if (fatti) ui.dici(`${NOMI[p]} chiude ${fatti === 2 ? 'due quadratini' : 'un quadratino'} e gioca ancora.`);
        else { p = 1 - p; ui.dici(''); }
        ui.turno(p);
      });
    }
    for (let r = 0; r <= N; r++) for (let c = 0; c < N; c++) lato('h', r, c);
    for (let r = 0; r < N; r++) for (let c = 0; c <= N; c++) lato('v', r, c);
    ui.punti(pt);
  }
});
