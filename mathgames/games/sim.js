/* Sim · Gustavus Simmons, 1969 */
(() => {
  // true if colouring edge a-b with p closes a triangle of p's colour; col maps "a-b" (a<b) → player
  const k = (a, b) => a < b ? a + '-' + b : b + '-' + a;
  const triangolo = (col, a, b, p) => [0, 1, 2, 3, 4, 5].find(c => c !== a && c !== b && col[k(a, c)] === p && col[k(b, c)] === p);
  console.assert(triangolo({ '0-2': 1, '1-2': 1 }, 0, 1, 1) === 2, 'sim: triangolo trovato');
  console.assert(triangolo({ '0-2': 1, '1-2': 0 }, 0, 1, 1) === undefined, 'sim: colori misti non contano');
  const LATI = [0, 1, 2, 3, 4, 5].flatMap(a => [0, 1, 2, 3, 4, 5].filter(b => b > a).map(b => [a, b]));
  const liberi = col => LATI.filter(([a, b]) => col[k(a, b)] === undefined);
  // does p, to move, win with perfect play? memo: position → answer
  function vince(col, p, memo) {
    const id = p + LATI.map(([a, b]) => col[k(a, b)] ?? '-').join('');
    if (id in memo) return memo[id];
    let si = false;
    for (const [a, b] of liberi(col)) {
      if (triangolo(col, a, b, p) !== undefined) continue;
      col[k(a, b)] = p; si = !vince(col, 1 - p, memo); delete col[k(a, b)];
      if (si) break;
    }
    return memo[id] = si;
  }

  GIOCHI.push({
    id: 'sim',
    nome: 'Triangoli (Sim)',
    frase: 'Sei punti, quindici righe. Chi disegna un triangolo del suo colore perde.',
    chips: ['1 o 2 giocatori', '3 minuti', 'grafi', 'niente pareggi'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g stroke-width="3.5" stroke-linecap="round" fill="none"><path class="matita" d="M60 8L101 31L101 69L60 84L19 69L19 31Z"/><path class="c0" d="M60 8L101 69M19 31L101 31"/><path class="c1" d="M60 8L19 69L101 69"/></g><g class="inchiostro">${[[60,8],[101,31],[101,69],[60,84],[19,69],[19,31]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g></svg>`,
    regole: [
      'Ci sono sei punti. A turno, unisci due punti con una riga del tuo colore.',
      'Ogni coppia di punti si può unire una volta sola: in tutto ci sono 15 righe.',
      'Chi forma un triangolo con tre righe del proprio colore perde. Gli incroci in mezzo non contano: servono tre dei sei punti.'
    ],
    perche: 'Qualcuno perde sempre: con sei punti e due colori un triangolo di un solo colore è inevitabile. È il caso più piccolo della teoria di Ramsey: in mezzo a molto disordine c\'è sempre un po\' di ordine. Con cinque punti, invece, si può colorare tutto senza triangoli.',
    viewBox: '0 0 400 400',
    avvio(svg, ui) {
      const pts = [0, 1, 2, 3, 4, 5].map(i => [200 + 160 * Math.sin(i * Math.PI / 3), 200 - 160 * Math.cos(i * Math.PI / 3)]);
      const base = S('g', { class: 'mano matita', 'stroke-width': 2, 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' }, svg);
      const linee = S('g', { class: 'mano righe', 'stroke-width': 7, 'stroke-linecap': 'round' }, svg);
      const tocchi = S('g', {}, svg);
      const punti = S('g', { class: 'inchiostro' }, svg);
      const col = {};
      let p = 0, finito = false;
      const fai = {};

      for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) {
        const [[x1, y1], [x2, y2]] = [pts[a], pts[b]];
        S('line', { x1, y1, x2, y2 }, base);
        const g = S('g', {}, tocchi);
        S('line', { x1, y1, x2, y2, class: 'ghost', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
        S('line', { x1, y1, x2, y2, class: 'hit', 'stroke-width': 16 }, g);
        mossa(g, `Riga dal punto ${a + 1} al punto ${b + 1}`, fai[k(a, b)] = () => {
          if (finito || col[k(a, b)] !== undefined) return;
          col[k(a, b)] = p;
          S('line', { x1, y1, x2, y2, class: 'c' + p + ' traccia', pathLength: 1 }, linee);
          g.remove();
          const c = triangolo(col, a, b, p);
          if (c !== undefined) {
            finito = true;
            const t = [pts[a], pts[b], pts[c]];
            linee.prepend(S('polygon', { points: t.map(q => q.join(',')).join(' '), class: 'bg' + p }));
            S('polygon', { points: t.map(q => q.join(',')).join(' '), class: 'c' + p, style: 'fill:none', 'stroke-width': 12 }, linee);
            ui.fine(`Vince ${NOMI[1 - p]}!`);
            ui.dici(`${NOMI[p]} ha chiuso un triangolo tra i punti ${[a, b, c].map(x => x + 1).sort().join(', ')}.`);
            return;
          }
          p = 1 - p; ui.turno(p);
          ui.dici(`Righe rimaste: ${15 - Object.keys(col).length}.`);
        });
      }
      pts.forEach(([cx, cy], i) => {
        S('circle', { cx, cy, r: 9 }, punti);
        S('text', { x: 200 + 190 * Math.sin(i * Math.PI / 3), y: 200 - 190 * Math.cos(i * Math.PI / 3), class: 'scritta', 'font-size': 22, style: 'fill:var(--soft)' }, punti).textContent = i + 1;
      });
      return facile => {
        const l = liberi(col), memo = {}, sicuri = q => liberi(col).filter(([a, b]) => triangolo(col, a, b, q) === undefined).length;
        const [a, b] = migliore(l, ([a, b]) => {
          if (triangolo(col, a, b, p) !== undefined) return -99;
          col[k(a, b)] = p;
          // the last ten lines are solved exactly; before that, keep more safe lines than the opponent
          const v = l.length <= 10 && !vince(col, 1 - p, memo) ? 99 : sicuri(p) - sicuri(1 - p);
          delete col[k(a, b)];
          return v;
        }, facile);
        fai[k(a, b)]();
      };
    }
  });
})();
