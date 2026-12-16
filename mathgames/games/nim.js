/* Nim · gioco antico, risolto da Charles Bouton nel 1901 */
(() => {
// Bouton's rule: true if whoever has to move from these rows loses against perfect play
const persa = (f, misere) => f.some(n => n > 1) ? f.reduce((a, n) => a ^ n) === 0 : f.filter(Boolean).length % 2 === (misere ? 1 : 0);
console.assert(persa([1, 3, 5, 7]) && !persa([1, 3, 5, 6]) && persa([0, 0, 0, 1], true) && !persa([0, 0, 0, 1]), 'nim: regola di Bouton');
GIOCHI.push({
  id: 'nim',
  nome: 'Nim',
  frase: 'Quattro file di fiammiferi. Prendi quanti vuoi da una fila sola: chi prende l\'ultimo vince.',
  chips: ['1 o 2 giocatori', '5 minuti', 'numeri binari', 'strategia'],
  disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g stroke-width="4" stroke-linecap="round">${[[1,12],[3,36],[5,60]].flatMap(([n,y])=>Array.from({length:n},(_,i)=>`<line class="inchiostro" x1="${60+(i-(n-1)/2)*16}" y1="${y}" x2="${60+(i-(n-1)/2)*16}" y2="${y+18}"/><circle class="c1" cx="${60+(i-(n-1)/2)*16}" cy="${y}" r="3.5" style="fill:var(--p2)"/>`)).join('')}</g></svg>`,
  regole: [
    'Ci sono quattro file con 1, 3, 5 e 7 fiammiferi.',
    'A turno, prendi uno o più fiammiferi, ma tutti dalla stessa fila. Qui: tocca un fiammifero e prendi lui e tutti quelli alla sua destra.',
    'Chi prende l\'ultimo fiammifero vince. Con la variante attiva, chi prende l\'ultimo perde.'
  ],
  perche: 'Nim ha una soluzione completa: scrivi quanti fiammiferi ci sono in ogni fila in numeri binari e sommali senza riporti (1 + 1 fa 0). Se il risultato è zero, chi deve muovere perde contro un avversario perfetto; altrimenti esiste sempre una mossa che lo riporta a zero. Charles Bouton lo dimostrò nel 1901.',
  opzioni: [{ id: 'misere', testo: 'Variante: chi prende l\'ultimo fiammifero perde' }],
  viewBox: '0 0 400 330',
  avvio(svg, ui, opz) {
    const file = [1, 3, 5, 7];
    let p = 0;
    svg.setAttribute('data-nim', '');
    const g0 = S('g', {}, svg);
    function disegna(fine) {
      g0.innerHTML = '';
      file.forEach((n, r) => {
        const y = 30 + r * 75, riga = S('g', {}, g0);
        S('text', { x: 24, y: y + 25, class: 'scritta', 'font-size': 22, style: 'fill:var(--soft)' }, riga).textContent = n;
        for (let i = 0; i < n; i++) {
          const x = 200 + (i - (7 - 1) / 2) * 42 + (7 - n) * 21, g = S('g', {}, riga);
          S('rect', { x: x - 10, y: y + 2, width: 20, height: 56, rx: 4, class: 'ghost', style: 'stroke:none' }, g);
          S('line', { x1: x, y1: y + 8, x2: x, y2: y + 56, class: 'inchiostro', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
          S('circle', { cx: x, cy: y + 8, r: 7, style: 'fill:var(--p2)' }, g);
          if (fine) continue;
          S('rect', { x: x - 20, y, width: 40, height: 60, class: 'hit' }, g);
          mossa(g, `Fila ${r + 1}: prendi ${n - i} fiammifer${n - i > 1 ? 'i' : 'o'}`, () => prendi(r, i));
        }
      });
    }
    // leaves i matches in row r
    function prendi(r, i) {
      const presi = file[r] - i;
      file[r] = i;
      if (file.every(v => v === 0)) {
        disegna(true);
        const w = opz.misere ? 1 - p : p;
        ui.fine(`Vince ${NOMI[w]}!`);
        return ui.dici(`${NOMI[p]} ha preso l'ultimo fiammifero.`);
      }
      ui.dici(`${NOMI[p]} prende ${presi} dalla fila ${r + 1}.`);
      p = 1 - p; ui.turno(p); disegna();
    }
    disegna();
    // in a lost position it takes as few as possible, to leave more chances of a mistake
    return facile => prendi(...migliore(file.flatMap((n, r) => Array.from({ length: n }, (_, i) => [r, i])),
      ([r, i]) => persa(file.map((n, k) => k === r ? i : n), opz.misere) ? 1 : i - file[r], facile));
  }
});
})();
