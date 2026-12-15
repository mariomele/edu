/* Il grafico bugiardo · cinque trucchi per far dire ai numeri quello che non dicono */
(() => {
  const L = 64, R = 380, T = 44, B = 226;   // chart frame inside the 400×270 sheet
  const TRUCCHI = ['L\'asse non parte da zero', 'Mostra solo un pezzetto di tempo', 'Vanno insieme, ma una non causa l\'altra', 'Il disegno cresce più del numero', 'Hanno chiesto a troppo poche persone'];
  const t = (svg, x, y, testo, size, colore, anchor) => {
    const n = S('text', { x, y, class: 'scritta', 'font-size': size, style: `fill:${colore}${anchor ? ';text-anchor:' + anchor : ''}` }, svg);
    n.textContent = testo; return n;
  };
  // y axis from lo to hi, with ticks; returns value → y
  function assi(svg, lo, hi, passi, etichetta) {
    const y = v => B - (v - lo) / (hi - lo) * (B - T);
    S('path', { d: `M${L} ${T - 12}V${B}H${R}`, 'stroke-width': 2.5, style: 'fill:none;stroke:var(--ink)' }, svg);
    passi.forEach(v => { S('line', { x1: L - 6, y1: y(v), x2: L, y2: y(v), 'stroke-width': 2, style: 'stroke:var(--ink)' }, svg); t(svg, L - 10, y(v), String(v), 15, 'var(--soft)', 'end'); });
    if (etichetta) t(svg, L - 4, T - 26, etichetta, 15, 'var(--soft)', 'start');
    return y;
  }
  function barre(svg, y, dati) {
    dati.forEach(([nome, v], i) => {
      const x = 120 + i * 140;
      S('rect', { x, y: y(v), width: 80, height: B - y(v), 'stroke-width': 2.5, style: `fill:${i ? 'var(--p2-bg)' : 'var(--p1-bg)'};stroke:${i ? 'var(--p2)' : 'var(--p1)'}` }, svg);
      t(svg, x + 40, y(v) - 14, String(v), 20, 'var(--ink)');
      t(svg, x + 40, B + 18, nome, 18, 'var(--ink)');
    });
  }
  const linea = (svg, punti, colore, tratteggio) => S('polyline', { points: punti.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), 'stroke-width': 3.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': tratteggio || 'none', style: `fill:none;stroke:${colore}` }, svg);
  function ape(svg, cx, cy, s) {
    const g = S('g', { transform: `translate(${cx} ${cy}) scale(${s})` }, svg);
    S('ellipse', { cx: -4, cy: -16, rx: 9, ry: 14, transform: 'rotate(-25 -4 -16)', 'stroke-width': 1.5, style: 'fill:var(--sheet);stroke:var(--ink)' }, g);
    S('ellipse', { cx: 0, cy: 0, rx: 24, ry: 15, 'stroke-width': 2, style: 'fill:oklch(86% .14 88);stroke:var(--ink)' }, g);
    S('path', { d: 'M-8-14q5 14 0 28M5-14q5 14 0 28M-24 0h-7', 'stroke-width': 4, style: 'fill:none;stroke:var(--ink)' }, g);
    S('circle', { cx: 26, cy: -2, r: 8, style: 'fill:var(--ink)' }, g);
  }
  const lago = d => 50 + 30 * Math.sin(2 * Math.PI * d / 365);
  console.assert(Math.abs(1 - lago(197.5) / lago(167.5) - .267) < .01, 'grafico: il lago perde un quarto in un mese');
  const MESI = 'GFMAMGLASOND';
  const SOLE = [3, 5, 8, 12, 18, 24, 28, 27, 20, 12, 6, 3], GELATI = [10, 12, 20, 35, 55, 80, 95, 92, 60, 30, 14, 10], SCOTTATURE = [0, 1, 2, 5, 12, 25, 34, 31, 15, 4, 1, 0];
  function mesi(svg, serie) {
    const x = i => L + 14 + i * (R - L - 28) / 11;
    S('path', { d: `M${L} ${T - 12}V${B}H${R}`, 'stroke-width': 2.5, style: 'fill:none;stroke:var(--ink)' }, svg);
    [...MESI].forEach((m, i) => t(svg, x(i), B + 16, m, 15, 'var(--soft)'));
    serie.forEach(([dati, colore, nome, tr], k) => {
      const max = Math.max(...dati);
      linea(svg, dati.map((v, i) => [x(i), B - 8 - v / max * (B - T - 16)]), colore, tr);
      t(svg, L + 8 + k * 112, T - 26, '● ' + nome, 16, colore, 'start');
    });
  }

  const ESEMPI = [
    { titolo: '«Il succo Slurp stravince: vende quattro volte più del succo Pluff!»', trucco: 0,
      falso: svg => barre(svg, assi(svg, 94, 103, [94, 96, 98, 100, 102], 'migliaia di bottiglie'), [['Pluff', 96], ['Slurp', 102]]),
      onesto: svg => barre(svg, assi(svg, 0, 110, [0, 20, 40, 60, 80, 100], 'migliaia di bottiglie'), [['Pluff', 96], ['Slurp', 102]]),
      spiega: 'Le barre partivano da 94, non da zero: così 96 e 102 sembravano una il quadruplo dell\'altra. Partendo da zero si vede la verità: Slurp vende circa il 6% in più.' },
    { titolo: '«Il Lago Placido si sta prosciugando: in un mese ha perso un quarto dell\'acqua!»', trucco: 1,
      falso: svg => {
        const y = assi(svg, 40, 60, [40, 45, 50, 55, 60], 'livello dell\'acqua (cm)');
        linea(svg, Array.from({ length: 31 }, (_, i) => [L + i / 30 * (R - L), y(lago(167.5 + i))]), 'var(--p1)');
        t(svg, L + 30, B + 18, 'metà giugno', 16, 'var(--soft)'); t(svg, R - 30, B + 18, 'metà luglio', 16, 'var(--soft)');
      },
      onesto: svg => {
        const y = assi(svg, 0, 90, [0, 20, 40, 60, 80], 'livello dell\'acqua (cm)'), x = d => L + d / 1095 * (R - L);
        S('rect', { x: x(167.5), y: T - 8, width: x(197.5) - x(167.5), height: B - T + 8, style: 'fill:var(--p2);opacity:.25' }, svg);
        t(svg, x(182), T - 26, 'il mese di prima', 15, 'var(--p2)');
        linea(svg, Array.from({ length: 220 }, (_, i) => [x(i * 5), y(lago(i * 5))]), 'var(--p1)');
        ['anno 1', 'anno 2', 'anno 3'].forEach((a, i) => t(svg, x(182 + i * 365), B + 18, a, 16, 'var(--soft)'));
      },
      spiega: 'Il grafico mostrava solo un mese d\'estate, quando il lago cala ogni anno. Guardando tre anni si vede che d\'inverno torna sempre a riempirsi: non si sta prosciugando.' },
    { titolo: '«Più gelati, più scottature: vietiamo i gelati in spiaggia!»', trucco: 2,
      falso: svg => mesi(svg, [[GELATI, 'var(--p1)', 'gelati'], [SCOTTATURE, 'var(--p2)', 'scottature']]),
      onesto: svg => mesi(svg, [[GELATI, 'var(--p1)', 'gelati'], [SCOTTATURE, 'var(--p2)', 'scottature'], [SOLE, 'var(--ink)', 'sole', '7 6']]),
      spiega: 'Gelati e scottature salgono insieme perché d\'estate c\'è il sole: è lui che fa venire voglia di gelato e che brucia la pelle. Due cose che vanno su e giù insieme non sono per forza una la causa dell\'altra.' },
    { titolo: '«Le api di Valle Fiorita sono raddoppiate: guardate che differenza!»', trucco: 3,
      falso: svg => {
        ape(svg, 110, 150, 1); ape(svg, 270, 128, 2);
        t(svg, 110, 236, 'l\'anno scorso: 1.000', 17, 'var(--ink)'); t(svg, 270, 236, 'quest\'anno: 2.000', 17, 'var(--ink)');
      },
      onesto: svg => {
        ape(svg, 110, 150, 1); ape(svg, 240, 150, 1); ape(svg, 320, 150, 1);
        t(svg, 110, 236, 'l\'anno scorso: 1.000', 17, 'var(--ink)'); t(svg, 280, 236, 'quest\'anno: 2.000', 17, 'var(--ink)');
      },
      spiega: 'Il numero è raddoppiato, ma l\'ape è stata ingrandita il doppio in larghezza e il doppio in altezza: così occupa quattro volte lo spazio e l\'occhio vede quattro volte le api. Per un numero doppio servono due api uguali.' },
    { titolo: '«Il 100% dei bambini preferisce la merenda Astro!»', trucco: 4,
      falso: svg => {
        S('circle', { cx: 200, cy: 130, r: 88, 'stroke-width': 2.5, style: 'fill:var(--p2);stroke:var(--ink)' }, svg);
        t(svg, 200, 124, '100%', 52, 'var(--sheet)'); t(svg, 200, 162, 'merenda Astro', 18, 'var(--sheet)');
        t(svg, 380, 236, '* sondaggio fatto a 3 bambini', 10, 'var(--soft)', 'end');
      },
      onesto: svg => {
        for (let i = 0; i < 380; i++) S('circle', { cx: 132 + (i % 38) * 6.6, cy: 40 + Math.floor(i / 38) * 17, r: 2.4, style: 'fill:var(--soft);opacity:.45' }, svg);
        [44, 70, 96].forEach(x => { S('circle', { cx: x, cy: 120, r: 9, style: 'fill:var(--p2)' }, svg); S('rect', { x: x - 9, y: 132, width: 18, height: 34, rx: 7, style: 'fill:var(--p2)' }, svg); });
        t(svg, 70, 192, 'i 3 intervistati', 15, 'var(--p2)');
        t(svg, 256, 222, 'tutti gli altri bambini: milioni', 15, 'var(--soft)');
      },
      spiega: 'Il sondaggio era fatto a tre bambini. Con così poche persone basta il caso (o tre amici di chi vende la merenda) per avere il 100%. Per dire qualcosa su tutti i bambini servono molte risposte, di bambini scelti a caso.' }
  ];

  GIOCHI.push({
    id: 'grafico', solo: true,
    nome: 'Il grafico bugiardo',
    frase: 'Cinque grafici da giornale, ognuno con un trucco. Scopri come ti stanno ingannando, poi guarda il grafico onesto.',
    chips: ['1 giocatore', '10 minuti', 'statistica', 'senso critico'],
    invito: 'Grafico 1 di 5',
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><path d="M14 8V78H112" style="fill:none;stroke:var(--ink)" stroke-width="3" stroke-linecap="round"/><path d="M8 62l12-4-12-4 12-4" style="fill:none;stroke:var(--p2)" stroke-width="2.5"/><rect x="30" y="56" width="26" height="22" style="fill:var(--p1-bg);stroke:var(--p1)" stroke-width="2.5"/><rect x="72" y="14" width="26" height="64" style="fill:var(--p2-bg);stroke:var(--p2)" stroke-width="2.5"/><text x="85" y="8" class="scritta" font-size="16" style="fill:var(--p2)">!!!</text></svg>`,
    regole: [
      'Ogni grafico ha un titolo da giornale e nasconde un trucco.',
      'Scegli quale trucco ha usato chi l\'ha disegnato. Poi guarda lo stesso dato disegnato in modo onesto.',
      'Un punto per ogni trucco scoperto. I dati sono inventati, i trucchi no: si trovano davvero sui giornali e in pubblicità.'
    ],
    perche: 'Un grafico è un disegno fatto da qualcuno, e chi disegna sceglie: da dove parte l\'asse, quale periodo mostrare, quante persone intervistare, quanto ingrandire una figura. Ogni scelta può far sembrare grande una cosa piccola. La statistica insegna a fare le domande giuste: quanti erano? Da dove parte l\'asse? Che cosa succede prima e dopo? C\'è una terza cosa che spiega tutto? Il libro classico su questo è «How to Lie with Statistics» di Darrell Huff, del 1954.',
    viewBox: '0 0 400 270',
    avvio(svg, ui) {
      const foglio = svg.parentNode;
      const titolo = H('p', { className: 'grande' });
      foglio.insertBefore(titolo, svg);
      const pan = H('div', { className: 'pannello' }, foglio);
      const giro = mescola(ESEMPI);
      let k = 0, punti = 0;
      function mostra(disegno) {
        svg.innerHTML = '';
        disegno(svg);
        t(svg, 396, 264, 'dati inventati per il gioco', 11, 'var(--soft)', 'end');
      }
      function esempio() {
        const e = giro[k];
        ui.titolo(`Grafico ${k + 1} di ${giro.length}`);
        ui.dici(`Trucchi scoperti: ${punti}`);
        titolo.textContent = e.titolo;
        mostra(e.falso);
        pan.innerHTML = '';
        H('p', { textContent: 'Qual è il trucco?' }, pan);
        const box = H('div', { className: 'scelte' }, pan);
        const bs = TRUCCHI.map((tr, i) => H('button', { type: 'button', className: 'btn', textContent: tr, onclick: () => {
          bs.forEach(b => b.disabled = true);
          bs[e.trucco].classList.add('giusto');
          if (i !== e.trucco) bs[i].classList.add('sbagliato'); else punti++;
          ui.dici(i === e.trucco ? `Scoperto! Trucchi scoperti: ${punti}` : `Il trucco era un altro. Trucchi scoperti: ${punti}`);
          const onesto = H('button', { type: 'button', className: 'btn forte', textContent: 'Mostra il grafico onesto', onclick: () => {
            onesto.remove();
            mostra(e.onesto);
            H('p', { className: 'spiega', textContent: e.spiega }, pan);
            const ultimo = k === giro.length - 1;
            H('button', { type: 'button', className: 'btn forte', textContent: ultimo ? 'Vedi il risultato' : 'Prossimo grafico', onclick: () => {
              if (!ultimo) { k++; return esempio(); }
              titolo.textContent = punti === 5 ? 'Nessun grafico ti frega più.' : 'Ora conosci cinque trucchi: cercali sul prossimo giornale.';
              pan.innerHTML = '';
              ui.fine(`${punti} su 5`);
            } }, pan);
          } }, pan);
        } }, box));
      }
      esempio();
    }
  });
})();
