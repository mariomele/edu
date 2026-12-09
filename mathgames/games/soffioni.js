/* Soffioni e vento (Dandelions) */
(() => {
  const N = 5, TURNI = 7;
  const DIR = [['nord', 0, -1, '↑'], ['nord-est', 1, -1, '↗'], ['est', 1, 0, '→'], ['sud-est', 1, 1, '↘'],
               ['sud', 0, 1, '↓'], ['sud-ovest', -1, 1, '↙'], ['ovest', -1, 0, '←'], ['nord-ovest', -1, -1, '↖']];
  // every flower sends seeds along the wind direction, all the way to the edge
  function soffia(b, [, dx, dy]) {
    const fiori = [];
    b.forEach((row, y) => row.forEach((v, x) => v === 'F' && fiori.push([x, y])));
    for (let [x, y] of fiori) while ((x += dx) >= 0 && (y += dy) >= 0 && x < N && y < N) if (b[y][x] === null) b[y][x] = 's';
  }
  {
    const b = Array.from({ length: N }, () => Array(N).fill(null)); b[0][0] = 'F';
    soffia(b, DIR[3]);
    console.assert(b[4][4] === 's' && b[1][1] === 's' && b[0][1] === null, 'soffioni: il vento porta i semi fino al bordo');
  }

  GIOCHI.push({
    id: 'soffioni',
    nome: 'Soffioni e vento',
    frase: 'Uno pianta soffioni, l\'altro sceglie da dove soffia il vento. Il prato sarà tutto coperto?',
    chips: ['2 giocatori', '5 minuti', 'geometria', 'ruoli diversi'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g class="matita" stroke-width="1.5"><rect x="20" y="10" width="70" height="70"/><path d="M34 10V80M48 10V80M62 10V80M76 10V80M20 24H90M20 38H90M20 52H90M20 66H90"/></g><g class="c0" stroke-width="2.5" stroke-linecap="round"><path d="M41 31l-6-6m6 6l6-6m-6 6v-8m0 8l-8 0m8 0h8"/></g><g style="fill:var(--p1)">${[[55,31],[69,31],[83,31]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g><path class="c1" d="M100 55h14m-5-5l5 5l-5 5" stroke-width="3" stroke-linecap="round" style="fill:none"/></svg>`,
    regole: [
      'Il prato è una griglia 5 × 5. Blu è i soffioni, Rosso è il vento.',
      'A turno: Blu pianta un soffione in una casella senza fiori; poi Rosso sceglie una delle otto direzioni del vento. Ogni direzione si usa una volta sola.',
      'Quando soffia il vento, ogni soffione sparge semi in quella direzione, su tutte le caselle in fila fino al bordo.',
      'Si giocano sette turni. Se alla fine tutte le caselle hanno un fiore o un seme vincono i soffioni, altrimenti vince il vento.'
    ],
    perche: 'I due giocatori non fanno la stessa cosa: uno lavora con le posizioni, l\'altro con le direzioni. Per difendersi il vento deve capire quali caselle nessuna direzione rimasta può più raggiungere, e i soffioni devono scegliere posti da cui le direzioni future coprano più caselle. È un piccolo esercizio di geometria su una griglia.',
    viewBox: '0 0 400 450',
    avvio(svg, ui) {
      const L = 60, X0 = 50, Y0 = 10, cx = x => X0 + x * L + L / 2, cy = y => Y0 + y * L + L / 2;
      const b = Array.from({ length: N }, () => Array(N).fill(null)), usate = new Set();
      let turno = 1, fase = 'fiore', finito = false;
      const griglia = S('g', { class: 'mano matita', 'stroke-width': 2.5 }, svg);
      for (let i = 0; i <= N; i++) {
        S('line', { x1: X0, y1: Y0 + i * L, x2: X0 + N * L, y2: Y0 + i * L }, griglia);
        S('line', { x1: X0 + i * L, y1: Y0, x2: X0 + i * L, y2: Y0 + N * L }, griglia);
      }
      const prato = S('g', {}, svg), tocchi = S('g', {}, svg), rosa = S('g', {}, svg);
      const fiore = (x, y, g) => {
        const f = S('g', { class: 'mano c0', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
        for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; S('line', { x1: cx(x), y1: cy(y), x2: cx(x) + 17 * Math.cos(a), y2: cy(y) + 17 * Math.sin(a) }, f); }
        S('circle', { cx: cx(x), cy: cy(y), r: 5, style: 'fill:var(--p1)' }, f);
      };
      function disegna() {
        prato.innerHTML = ''; tocchi.innerHTML = ''; rosa.innerHTML = '';
        b.forEach((row, y) => row.forEach((v, x) => {
          if (v === 'F') fiore(x, y, prato);
          else if (v === 's') S('circle', { cx: cx(x), cy: cy(y), r: 6, style: 'fill:var(--p1);opacity:.75' }, prato);
          if (!finito && fase === 'fiore' && v !== 'F') {
            const g = S('g', {}, tocchi);
            S('circle', { cx: cx(x), cy: cy(y), r: 14, class: 'ghost' }, g);
            S('rect', { x: cx(x) - L / 2, y: cy(y) - L / 2, width: L, height: L, class: 'hit' }, g);
            mossa(g, `Pianta un soffione: fila ${y + 1}, colonna ${x + 1}`, () => { b[y][x] = 'F'; fase = 'vento'; ui.turno(1); ui.dici('Vento: scegli una direzione.'); disegna(); });
          }
        }));
        // compass: the wind's eight directions, each usable once
        const RX = 200, RY = 385;
        S('circle', { cx: RX, cy: RY, r: 6, class: 'inchiostro' }, rosa);
        DIR.forEach((d, i) => {
          const [nome, dx, dy, freccia] = d, x = RX + dx * 50, y = RY + dy * 50, g = S('g', {}, rosa), uso = usate.has(i);
          S('circle', { cx: x, cy: y, r: 19, class: uso ? 'matita' : 'c1', 'stroke-width': 2.5, style: `fill:var(--${uso ? 'sheet' : 'p2-bg'})` }, g);
          S('text', { x, y: y + 1, class: 'scritta', 'font-size': 24, style: `fill:var(--${uso ? 'line' : 'p2'})` }, g).textContent = freccia;
          if (uso) S('line', { x1: x - 14, y1: y + 14, x2: x + 14, y2: y - 14, class: 'matita', 'stroke-width': 3 }, g);
          if (!finito && fase === 'vento' && !uso) {
            S('circle', { cx: x, cy: y, r: 22, class: 'ghost' }, g); S('circle', { cx: x, cy: y, r: 22, class: 'hit' }, g);
            mossa(g, `Vento da soffiare verso ${nome}`, () => vento(i));
          }
        });
      }
      function vento(i) {
        usate.add(i); soffia(b, DIR[i]);
        const vuote = b.flat().filter(v => v === null).length;
        if (!vuote) { finito = true; disegna(); ui.fine(`Vince ${NOMI[0]}!`); return ui.dici('Il prato è tutto coperto: vincono i soffioni.'); }
        if (turno === TURNI) { finito = true; disegna(); ui.fine(`Vince ${NOMI[1]}!`); return ui.dici(`Sette turni finiti: restano ${vuote} caselle vuote, vince il vento.`); }
        turno++; fase = 'fiore'; ui.turno(0);
        ui.dici(`Turno ${turno} di ${TURNI}. Caselle vuote: ${vuote}. Soffioni: pianta un fiore.`);
        disegna();
      }
      ui.dici(`Turno 1 di ${TURNI}. Soffioni: pianta un fiore.`);
      disegna();
    }
  });
})();
