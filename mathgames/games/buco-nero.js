/* Buco nero (Black Hole) · Walter Joris */
(() => {
  const R = 6;                                     // rows 1..6 → 21 circles, 20 moves, 1 black hole
  const vicini = (r, i) => [[r, i - 1], [r, i + 1], [r - 1, i - 1], [r - 1, i], [r + 1, i], [r + 1, i + 1]].filter(([rr, ii]) => rr >= 0 && rr < R && ii >= 0 && ii <= rr);
  console.assert(vicini(0, 0).length === 2 && vicini(3, 1).length === 6, 'buco nero: vicini');
  const POSTI = Array.from({ length: R }, (_, r) => Array.from({ length: r + 1 }, (_, i) => [r, i])).flat();
  const VIC = POSTI.map(q => vicini(...q).map(([r, i]) => r * (r + 1) / 2 + i));
  // t: the 21 circles in a row. With one left: how well q did (a win counts more than any margin)
  const resa = (t, q) => { let d = 0; for (const j of VIC[t.indexOf(null)]) d += t[j][0] === q ? -t[j][1] : t[j][1]; return d + 100 * Math.sign(d); };
  // q to move with number n: best result against perfect play
  function perfetta(t, q, n) {
    const vuoti = t.flatMap((v, i) => v ? [] : [i]);
    if (vuoti.length === 1) return resa(t, q);
    let top = -Infinity;
    for (const i of vuoti) { t[i] = [q, n]; top = Math.max(top, -perfetta(t, 1 - q, n + q)); t[i] = null; }
    return top;
  }
  // q to move: average result of 150 games finished at random
  function media(t, q, n) {
    const vuoti = t.flatMap((v, i) => v ? [] : [i]);
    let s = 0;
    for (let g = 0; g < 150; g++) {
      const u = [...t]; let a = q, m = n;
      for (const i of mescola(vuoti).slice(1)) { u[i] = [a, m]; m += a; a = 1 - a; }
      s += resa(u, q);
    }
    return s / 150;
  }

  GIOCHI.push({
    id: 'buco-nero',
    nome: 'Buco nero',
    frase: 'Scrivete i numeri da 1 a 10. L\'ultimo cerchio vuoto risucchia tutto quello che ha intorno.',
    chips: ['1 o 2 giocatori', '5 minuti', 'somme', 'calcolo'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g class="inchiostro" stroke-width="2" style="fill:var(--sheet)">${[[60,14],[48,36],[72,36],[36,58],[60,58],[84,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10"/>`).join('')}</g><circle cx="60" cy="58" r="10" style="fill:var(--ink)"/><text class="scritta c0" x="48" y="37" font-size="13">7</text><text class="scritta c1" x="72" y="37" font-size="13">2</text><text class="scritta c0" x="84" y="59" font-size="13">5</text></svg>`,
    regole: [
      'Ci sono 21 cerchi disposti a triangolo.',
      'A turno, ognuno scrive il suo prossimo numero in un cerchio vuoto: Blu scrive 1, Rosso scrive 1, Blu scrive 2, Rosso scrive 2… fino a 10.',
      'Dopo 20 mosse resta un solo cerchio vuoto: è il buco nero, e risucchia tutti i numeri nei cerchi che lo toccano.',
      'Ognuno somma i propri numeri risucchiati. Vince chi ha la somma più piccola.'
    ],
    perche: 'Il buco nero non si sceglie: si forma da solo, nell\'unico posto che nessuno ha riempito. Così ogni numero grande va messo dove è improbabile che resti un buco, e ogni numero piccolo serve come "scudo" da sacrificare. È un esercizio di somme e di previsione: quali cerchi resteranno vuoti per ultimi?',
    viewBox: '0 0 400 360',
    avvio(svg, ui) {
      const D = 60, X = (r, i) => 200 + (i - r / 2) * D, Y = r => 34 + r * D * .87;
      const b = Array.from({ length: R }, (_, r) => Array(r + 1).fill(null));   // [player, number]
      let p = 0, n = 1, ultimo = '';
      const cerchi = S('g', {}, svg), tocchi = S('g', {}, svg);
      function disegna(buco) {
        cerchi.innerHTML = ''; tocchi.innerHTML = '';
        const vic = buco ? vicini(...buco).map(v => v.join()) : [];
        b.forEach((row, r) => row.forEach((v, i) => {
          const x = X(r, i), y = Y(r), nero = buco && buco[0] === r && buco[1] === i, ris = vic.includes(r + ',' + i);
          S('circle', { cx: x, cy: y, r: 25, class: 'mano inchiostro', 'stroke-width': ris || ultimo === r + ',' + i ? 5 : 2.5, style: `fill:var(--${nero ? 'ink' : v ? (v[0] ? 'p2-bg' : 'p1-bg') : 'sheet'})` }, cerchi);
          if (v) S('text', { x, y: y + 1, class: 'scritta c' + v[0], 'font-size': 30 }, cerchi).textContent = v[1];
          if (!v && !buco) {
            const g = S('g', {}, tocchi);
            S('circle', { cx: x, cy: y, r: 12, class: 'ghost' }, g);
            S('circle', { cx: x, cy: y, r: 27, class: 'hit' }, g);
            mossa(g, `Scrivi ${n} nel cerchio fila ${r + 1}, posto ${i + 1}`, () => scrivi(r, i));
          }
        }));
      }
      function scrivi(r, i) {
        b[r][i] = [p, n]; ultimo = r + ',' + i;
        if (p === 1) n++;
        p = 1 - p;
        if (n > 10) return fine();
        ui.turno(p); ui.dici(`${NOMI[p]} scrive ${n}.`); disegna();
      }
      function fine() {
        let buco; ultimo = '';
        b.forEach((row, r) => row.forEach((v, i) => { if (!v) buco = [r, i]; }));
        const somma = [0, 0];
        for (const [r, i] of vicini(...buco)) if (b[r][i]) somma[b[r][i][0]] += b[r][i][1];
        disegna(buco); ui.punti(somma);
        if (somma[0] === somma[1]) ui.fine('Pareggio!');
        else ui.fine(`Vince ${NOMI[somma[0] < somma[1] ? 0 : 1]}!`);
        ui.dici(`Risucchiati: ${NOMI[0]} ${somma[0]}, ${NOMI[1]} ${somma[1]}. Vince la somma più piccola.`);
      }
      ui.dici(`${NOMI[0]} scrive 1.`);
      disegna();
      return facile => {
        const t = b.flat(), vuoti = t.flatMap((v, i) => v ? [] : [i]), stima = vuoti.length <= 7 ? perfetta : media;
        scrivi(...POSTI[migliore(vuoti, i => { t[i] = [p, n]; const v = -stima(t, 1 - p, n + p); t[i] = null; return v; }, facile)]);
      };
    }
  });
})();
