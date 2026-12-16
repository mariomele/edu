/* Arriva a 100 · gioco tradizionale di sottrazione (qui: somma fino a 100) */
GIOCHI.push({
  id: 'arriva-a-100',
  nome: 'Arriva a 100',
  frase: 'A turno aggiungete un numero da 1 a 10. Chi dice 100 vince.',
  chips: ['1 o 2 giocatori', '3 minuti', 'aritmetica', 'divisione con resto'],
  disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><text class="scritta c0" x="34" y="42" font-size="30">89</text><text class="scritta" x="60" y="42" font-size="24" style="fill:var(--soft)">→</text><text class="scritta c1" x="88" y="42" font-size="30">100</text><path class="c1" d="M68 62q20 10 40-2" fill="none" stroke-width="3" stroke-linecap="round" style="fill:none"/></svg>`,
  regole: [
    'Si parte da 0. A turno, ognuno aggiunge al totale un numero da 1 a 10.',
    'Non si può superare 100.',
    'Chi porta il totale esattamente a 100 vince.'
  ],
  perche: 'Chi dice 89 ha già vinto: qualunque numero aggiunga l\'altro (da 1 a 10), arriva tra 90 e 99, e da lì manca sempre meno di 11 a 100. Allo stesso modo vince chi dice 78, 67, 56… cioè i numeri che divisi per 11 danno resto 1. Il primo giocatore può vincere sempre, se comincia con 1.',
  viewBox: '0 0 400 330',
  avvio(svg, ui) {
    let tot = 0, p = 0;
    const storia = [];
    const grande = S('text', { x: 200, y: 70, class: 'scritta', 'font-size': 84, style: 'fill:var(--ink)' }, svg);
    const riga = S('text', { x: 200, y: 140, class: 'scritta', 'font-size': 20, style: 'fill:var(--soft)' }, svg);
    S('line', { x1: 40, y1: 172, x2: 360, y2: 172, class: 'matita mano righe', 'stroke-width': 2 }, svg);
    const tasti = S('g', {}, svg);
    function disegna(fine) {
      grande.textContent = tot;
      riga.textContent = storia.length ? storia.slice(-8).map(([, n]) => '+' + n).join('  ') : 'totale';
      tasti.innerHTML = '';
      if (fine) return;
      for (let n = 1; n <= 10; n++) {
        if (tot + n > 100) continue;
        const x = 58 + ((n - 1) % 5) * 71, y = 215 + Math.floor((n - 1) / 5) * 72, g = S('g', {}, tasti);
        S('circle', { cx: x, cy: y, r: 28, class: 'mano inchiostro', 'stroke-width': 2.5, style: 'fill:var(--sheet)' }, g);
        S('circle', { cx: x, cy: y, r: 28, class: 'ghost' }, g);
        S('text', { x, y: y + 1, class: 'scritta', 'font-size': 30, style: 'fill:var(--ink)' }, g).textContent = '+' + n;
        mossa(g, `Aggiungi ${n}: il totale diventa ${tot + n}`, () => aggiungi(n));
      }
    }
    function aggiungi(n) {
      tot += n; storia.push([p, n]);
      if (tot === 100) { disegna(true); ui.fine(`Vince ${NOMI[p]}!`); return ui.dici(`${NOMI[p]} ha detto 100.`); }
      ui.dici(`${NOMI[p]} aggiunge ${n}.`);
      p = 1 - p; ui.turno(p); disegna();
    }
    disegna();
    // the winning totals are 1, 12, 23 … 89, 100
    return facile => aggiungi(migliore([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(n => tot + n <= 100), n => (tot + n) % 11 === 1 ? 1 : 0, facile));
  }
});
