/* Maiale (Pig) · gioco di dadi tradizionale */
GIOCHI.push({
  id: 'maiale',
  nome: 'Maiale',
  frase: 'Tira il dado quanto vuoi, ma se esce 1 perdi tutto il turno. Primo a 100.',
  chips: ['1 o 2 giocatori', '10 minuti', 'probabilità', 'rischio'],
  disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><rect x="32" y="18" width="54" height="54" rx="10" class="inchiostro" stroke-width="3" style="fill:var(--sheet)"/><g style="fill:var(--p2)"><circle cx="46" cy="32" r="5"/><circle cx="59" cy="45" r="5"/><circle cx="72" cy="58" r="5"/></g></svg>`,
  regole: [
    'Al tuo turno tira il dado quante volte vuoi: i numeri usciti si sommano nel punteggio del turno.',
    'Quando decidi di fermarti, tocca "Tengo": il punteggio del turno va nel tuo totale e passa la mano.',
    'Se esce 1, perdi i punti di questo turno e passa la mano.',
    'Vince chi arriva per primo a 100 punti.'
  ],
  perche: 'È un gioco sul rischio: ogni tiro vale in media 4 punti se va bene, ma con probabilità 1 su 6 ti fa perdere tutto quello che hai accumulato nel turno. Conti alla mano, conviene fermarsi intorno ai 20 punti di turno; ma quando l\'avversario è vicino a 100 conviene rischiare di più.',
  viewBox: '0 0 400 330',
  avvio(svg, ui) {
    const tot = [0, 0], OBI = 100;
    let p = 0, turno = 0, ultimo = null, finito = false;
    const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
    const dado = S('g', {}, svg), testo = S('text', { x: 200, y: 200, class: 'scritta', 'font-size': 30, style: 'fill:var(--ink)' }, svg), tasti = S('g', {}, svg);
    function disegna() {
      dado.innerHTML = '';
      S('rect', { x: 150, y: 30, width: 100, height: 100, rx: 18, class: 'mano inchiostro', 'stroke-width': 4, style: 'fill:var(--sheet)' }, dado);
      if (ultimo) for (const [dx, dy] of PIPS[ultimo]) S('circle', { cx: 200 + dx * 27, cy: 80 + dy * 27, r: 10, style: `fill:var(--${ultimo === 1 ? 'ink' : p ? 'p2' : 'p1'})` }, dado);
      else S('text', { x: 200, y: 82, class: 'scritta', 'font-size': 44, style: 'fill:var(--line)' }, dado).textContent = '?';
      testo.textContent = finito ? '' : `punti di questo turno: ${turno}`;
      tasti.innerHTML = '';
      if (finito) return;
      [['Tiro il dado', 100, tira], ['Tengo', 300, tieni]].forEach(([t, x, fn], i) => {
        const g = S('g', {}, tasti);
        S('rect', { x: x - 85, y: 240, width: 170, height: 56, rx: 28, class: 'inchiostro', 'stroke-width': 2.5, style: `fill:var(--${i ? 'sheet' : p ? 'p2-bg' : 'p1-bg'})` }, g);
        S('rect', { x: x - 85, y: 240, width: 170, height: 56, rx: 28, class: 'ghost' }, g);
        S('text', { x, y: 269, class: 'scritta', 'font-size': 28, style: 'fill:var(--ink)' }, g).textContent = t;
        mossa(g, t, fn);
      });
    }
    function tira() {
      ultimo = 1 + Math.floor(Math.random() * 6);
      if (ultimo === 1) { ui.dici(`${NOMI[p]} tira 1: perde ${turno} punti.`); turno = 0; p = 1 - p; ui.turno(p); }
      else {
        turno += ultimo; ui.dici(`${NOMI[p]} tira ${ultimo}.`);
        if (tot[p] + turno >= OBI) { tot[p] += turno; turno = 0; finito = true; ui.punti(tot); disegna(); ui.fine(`Vince ${NOMI[p]}!`); return ui.dici(`${NOMI[p]} arriva a ${tot[p]}.`); }
      }
      disegna();
    }
    function tieni() {
      if (!turno) return ui.dici('Prima tira almeno una volta.');
      tot[p] += turno; ui.dici(`${NOMI[p]} tiene ${turno} punti.`); turno = 0; ui.punti(tot);
      p = 1 - p; ui.turno(p); ultimo = null; disegna();
    }
    ui.punti(tot); disegna();
    // Todd Neller's rule of thumb: near the end roll to win, otherwise hold at about 21, a bit more when behind. Easy: holds too early
    return facile => {
      const soglia = facile ? 10 : Math.max(...tot) >= 71 ? OBI : 21 + Math.round((tot[1 - p] - tot[p]) / 8);
      turno && turno >= soglia ? tieni() : tira();
    };
  }
});
