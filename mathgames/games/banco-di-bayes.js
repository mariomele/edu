/* Il Banco di Bayes · tre tavoli in cui l'intuito perde contro la probabilità */
(() => {
  // at least two of n people share a birthday (365 days, no leap years)
  const pCompleanno = n => { let q = 1; for (let k = 0; k < n; k++) q *= (365 - k) / 365; return 1 - q; };
  console.assert(Math.abs(pCompleanno(23) - 0.5073) < 0.001, 'bayes: 23 persone ≈ 50,7%');
  const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const GG = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const data = d => { let m = 0; while (d >= GG[m]) d -= GG[m++]; return `${d + 1} ${MESI[m]}`; };
  console.assert(data(0) === '1 gennaio' && data(364) === '31 dicembre', 'bayes: giorno → data');
  const pc = x => (x * 100).toLocaleString('it-IT', { maximumFractionDigits: 1 }) + '%';
  // one full Monty Hall hand: the host always opens a goat that isn't yours
  const tre = cambia => {
    const auto = caso(0, 2), mia = caso(0, 2);
    const aperta = mescola([0, 1, 2].filter(j => j !== mia && j !== auto))[0];
    return (cambia ? 3 - mia - aperta : mia) === auto;
  };
  {
    let v = 0; for (let i = 0; i < 3000; i++) v += tre(true);
    console.assert(Math.abs(v / 3000 - 2 / 3) < .06, 'bayes: cambiando si vince 2 volte su 3');
  }
  // a class of n people: the shared birthday, or -1
  const classe = n => { const visti = new Set(); for (let i = 0; i < n; i++) { const d = caso(0, 364); if (visti.has(d)) return d; visti.add(d); } return -1; };

  GIOCHI.push({
    id: 'bayes', solo: true,
    nome: 'Il Banco di Bayes',
    frase: 'Tre tavoli in cui l\'intuito sbaglia. Scommetti, poi fai giocare il computer mille volte e guarda chi aveva ragione.',
    chips: ['1 giocatore', '10 minuti', 'probabilità', 'paradossi'],
    invito: 'Tre porte',
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g stroke-width="3" stroke-linejoin="round" style="stroke:var(--ink)">${[8, 46, 84].map((x, i) => `<rect x="${x}" y="22" width="28" height="56" rx="2" style="fill:${i === 1 ? 'var(--p2-bg)' : 'var(--p1-bg)'}"/><circle cx="${x + 22}" cy="52" r="2.5" style="fill:var(--ink)"/>`).join('')}</g><text x="60" y="12" class="scritta" font-size="20" style="fill:var(--p2)">?</text></svg>`,
    regole: [
      'Ci sono tre tavoli: Tre porte, Compleanni e Cinque teste. Si giocano nell\'ordine che vuoi.',
      'A ogni tavolo prima rispondi d\'istinto, poi fai giocare il computer tante volte e guardi i risultati.',
      'Quando hai visto tutti e tre i tavoli, il banco ti dice quante volte l\'intuito aveva ragione.'
    ],
    perche: 'Tre tavoli, tre trappole. Nelle tre porte arriva un\'informazione nuova (il conduttore apre una capra) e le probabilità cambiano, ma non come sembra: è la probabilità condizionata, che il reverendo inglese Thomas Bayes studiò nel Settecento. Nei compleanni l\'intuito pensa a una persona sola invece che alle 253 coppie. Nella moneta l\'intuito vede una memoria che non c\'è. Quando intuito e numeri litigano, conviene far giocare il computer mille volte.',
    viewBox: '0 0 400 300',
    avvio(svg, ui) {
      const foglio = svg.parentNode;
      const schede = H('div', { className: 'schede' });
      schede.setAttribute('role', 'group'); schede.setAttribute('aria-label', 'Tavoli');
      foglio.insertBefore(schede, svg);
      const pan = H('div', { className: 'pannello' }, foglio);
      const TAV = { porte: ['Tre porte', porte], compleanni: ['Compleanni', compleanni], teste: ['Cinque teste', teste] };
      const chiavi = Object.keys(TAV), visti = new Set();
      let giusti = 0, gen = 0;
      // timers die when the player changes table or restarts
      const dopo = (ms, fn) => { const g = gen; setTimeout(() => g === gen && svg.isConnected && fn(), ms); };
      const bottoni = chiavi.map(k => H('button', { type: 'button', textContent: TAV[k][0], onclick: () => apri(k) }, schede));
      function apri(k) {
        gen++;
        bottoni.forEach((b, i) => b.setAttribute('aria-pressed', chiavi[i] === k));
        svg.innerHTML = ''; pan.innerHTML = ''; ui.dici('');
        ui.titolo(TAV[k][0]);
        TAV[k][1]();
      }
      function visto(k, giusto) {
        if (visti.has(k)) return;
        visti.add(k); if (giusto) giusti++;
        bottoni[chiavi.indexOf(k)].textContent = TAV[k][0] + ' ✓';
        if (visti.size === 3) setTimeout(() => svg.isConnected && ui.fine(`Intuito ${giusti} su 3`), 1200);
      }
      // a bar that fills to x (0..1)
      function barra(etichetta, colore) {
        const r = H('div', { className: 'barra' }, pan);
        r.style.setProperty('--c', colore);
        H('span', { textContent: etichetta }, r);
        const b = H('b', {}, H('i', {}, r)), v = H('span', { textContent: '–' }, r);
        return x => { b.style.width = x * 100 + '%'; v.textContent = pc(x); };
      }
      // instinct first: the chosen answer is marked, right and wrong are shown after the simulation
      function scommessa(opzioni, poi) {
        const box = H('div', { className: 'scelte' }, pan);
        const bs = opzioni.map((t, i) => H('button', { type: 'button', className: 'btn', textContent: t, onclick: () => { bs.forEach(b => b.disabled = true); bs[i].classList.add('forte'); poi(i); } }, box));
        return (scelta, giusta) => { bs[scelta].classList.remove('forte'); bs[giusta].classList.add('giusto'); if (scelta !== giusta) bs[scelta].classList.add('sbagliato'); };
      }
      const spiega = t => H('p', { className: 'spiega', textContent: t }, pan);

      /* ---- Tre porte ---- */
      const conto = { resto: [0, 0], cambio: [0, 0] };   // [wins, hands]
      let primaScelta = null;
      function disegnaPorte(st) {
        svg.innerHTML = '';
        [0, 1, 2].forEach(i => {
          const x = 25 + i * 125, y = 60, w = 100, h = 190, g = S('g', {}, svg);
          if (i === st.aperta || st.svela) {
            S('rect', { x, y, width: w, height: h, rx: 3, 'stroke-width': 3, style: 'fill:var(--paper);stroke:var(--ink)' }, g);
            S('text', { x: x + w / 2, y: y + h / 2 + 10, 'font-size': 62, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g).textContent = i === st.auto ? '🚗' : '🐐';
            S('path', { d: `M${x} ${y}L${x - 14} ${y + 14}V${y + h - 14}L${x} ${y + h}Z`, 'stroke-width': 3, 'stroke-linejoin': 'round', style: 'fill:var(--p1-bg);stroke:var(--ink)' }, g);
          } else {
            S('rect', { x, y, width: w, height: h, rx: 3, 'stroke-width': 3, style: 'fill:var(--p1-bg);stroke:var(--ink)' }, g);
            S('text', { x: x + w / 2, y: y + 70, class: 'scritta', 'font-size': 56, style: 'fill:var(--p1)' }, g).textContent = i + 1;
            S('circle', { cx: x + w - 18, cy: y + h / 2 + 20, r: 6, style: 'fill:var(--ink)' }, g);
          }
          if (i === st.mia) {
            S('rect', { x: x - 7, y: y - 7, width: w + 14, height: h + 14, rx: 8, 'stroke-width': 4, style: 'fill:none;stroke:var(--p2)' }, g);
            S('text', { x: x + w / 2, y: 30, class: 'scritta', 'font-size': 26, style: 'fill:var(--p2)' }, g).textContent = 'la tua';
          }
          if (st.tocca) { S('rect', { x, y, width: w, height: h, class: 'hit' }, g); mossa(g, `Porta ${i + 1}`, () => st.tocca(i)); }
        });
      }
      function porte() {
        const auto = caso(0, 2);
        ui.dici('Dietro una porta c\'è un\'auto, dietro le altre due una capra.');
        H('p', { className: 'grande', textContent: 'Scegli una porta.' }, pan);
        disegnaPorte({ tocca: mia => {
          const aperta = mescola([0, 1, 2].filter(j => j !== mia && j !== auto))[0], altra = 3 - mia - aperta;
          disegnaPorte({ mia, aperta, auto });
          pan.innerHTML = '';
          H('p', { className: 'grande', textContent: `Il conduttore sa dov'è l'auto. Apre la porta ${aperta + 1}: c'è una capra. Resti sulla ${mia + 1} o cambi?` }, pan);
          const box = H('div', { className: 'scelte' }, pan);
          const decidi = cambia => {
            const fin = cambia ? altra : mia, vinto = fin === auto, c = conto[cambia ? 'cambio' : 'resto'];
            if (primaScelta === null) primaScelta = cambia;
            c[1]++; if (vinto) c[0]++;
            disegnaPorte({ mia: fin, auto, svela: true });
            ui.dici(vinto ? 'Hai vinto l\'auto!' : `Capra! L'auto era dietro la porta ${auto + 1}.`);
            pan.innerHTML = '';
            const volte = ([v, n]) => `<b>${v}</b> ${v === 1 ? 'volta' : 'volte'} su ${n}`;
            H('p', { innerHTML: `Restando hai vinto ${volte(conto.resto)}. Cambiando hai vinto ${volte(conto.cambio)}.` }, pan);
            const az = H('div', { className: 'scelte' }, pan);
            H('button', { type: 'button', className: 'btn', textContent: 'Un\'altra mano', onclick: () => { pan.innerHTML = ''; porte(); } }, az);
            H('button', { type: 'button', className: 'btn forte', textContent: 'Fai giocare il computer 1000 volte', onclick: simula }, az);
          };
          H('button', { type: 'button', className: 'btn', textContent: `Resto sulla ${mia + 1}`, onclick: () => decidi(false) }, box);
          H('button', { type: 'button', className: 'btn', textContent: `Cambio: passo alla ${altra + 1}`, onclick: () => decidi(true) }, box);
        } });
      }
      function simula() {
        pan.innerHTML = '';
        H('p', { textContent: 'Il computer gioca 1000 mani restando sempre e 1000 cambiando sempre.' }, pan);
        const bR = barra('Restando', 'var(--p2)'), bC = barra('Cambiando', 'var(--p1)');
        let r = 0, c = 0; for (let i = 0; i < 1000; i++) { r += tre(false); c += tre(true); }
        dopo(60, () => { bR(r / 1000); bC(c / 1000); });
        dopo(1100, () => {
          ui.dici('Cambiare porta vince due volte su tre.');
          spiega('Quando scegli, hai 1 possibilità su 3 di prendere l\'auto. Il conduttore sa dov\'è e apre sempre una capra: questo non cambia niente per la tua porta, che resta a 1 su 3. Le altre 2 possibilità su 3 finiscono tutte sull\'unica porta rimasta chiusa. Prova a immaginare 100 porte: ne scegli una e il conduttore ne apre 98 con le capre. Resteresti?');
          H('button', { type: 'button', className: 'btn', textContent: 'Gioca ancora a mano', onclick: () => { pan.innerHTML = ''; porte(); } }, pan);
          visto('porte', primaScelta === true);
        });
      }

      /* ---- Compleanni ---- */
      function griglia(n) {
        svg.innerHTML = '';
        const x0 = 66, y0 = 6, L = 27, celle = [];
        for (let k = 0; k < 100; k++) celle.push(S('rect', { x: x0 + (k % 10) * L, y: y0 + Math.floor(k / 10) * L, width: L - 4, height: L - 4, rx: 4, 'stroke-width': 2, style: 'fill:var(--sheet);stroke:var(--line)' }, svg));
        const scritta = S('text', { x: 200, y: 290, class: 'scritta', 'font-size': 22, style: 'fill:var(--ink)' }, svg);
        scritta.textContent = `100 classi da ${n} persone`;
        return { celle, scritta };
      }
      function compleanni() {
        let n = 23;
        griglia(n);
        H('p', { className: 'grande', textContent: 'In una classe ci sono 23 persone. Che probabilità c\'è che almeno due compiano gli anni lo stesso giorno?' }, pan);
        const svela = scommessa(['Quasi nessuna: 5%', 'Poca: 25%', 'Metà e metà: 50%', 'Quasi sicuro: 95%'], scelta => {
          const via = H('button', { type: 'button', className: 'btn forte', textContent: 'Fai 100 classi', onclick: () => { via.remove(); corri(n, () => {
            svela(scelta, 2);
            ui.dici(`Con 23 persone la probabilità esatta è ${pc(pCompleanno(23))}: metà e metà.`);
            spiega('Non conta il tuo compleanno: contano tutte le coppie. In 23 persone le coppie sono 253 (23 × 22 : 2) e ognuna ha una piccola probabilità di coincidere. Tante piccole probabilità insieme fanno metà e metà.');
            const box = H('label', { className: 'cursore' }, pan);
            const testo = H('span', {}, box);
            const cur = H('input', { type: 'range', min: 2, max: 70, value: n }, box);
            const scrivi = () => { testo.innerHTML = `Persone in classe: <b>${n}</b>. Probabilità di un compleanno doppio: <b>${pc(pCompleanno(n))}</b>`; };
            cur.oninput = () => { n = +cur.value; scrivi(); };
            scrivi();
            H('button', { type: 'button', className: 'btn', textContent: 'Rifai 100 classi', onclick: () => corri(n) }, pan);
            visto('compleanni', scelta === 2);
          }); } }, pan);
        });
      }
      function corri(n, fine) {
        gen++;
        const { celle, scritta } = griglia(n);
        let doppi = 0;
        celle.forEach((c, k) => dopo(18 * k, () => {
          const d = classe(n);
          if (d >= 0) doppi++;
          c.style.fill = d >= 0 ? 'var(--p2)' : 'var(--p1-bg)'; c.style.stroke = d >= 0 ? 'var(--p2)' : 'var(--p1)';
          S('title', {}, c).textContent = d >= 0 ? `Classe ${k + 1}: due persone nate il ${data(d)}` : `Classe ${k + 1}: tutti compleanni diversi`;
          scritta.textContent = `Classi con un compleanno doppio: ${doppi} su ${k + 1}`;
          if (k === 99 && fine) fine();
        }));
      }

      /* ---- Cinque teste ---- */
      function teste() {
        svg.innerHTML = '';
        S('text', { x: 200, y: 140, class: 'scritta', 'font-size': 90, style: 'fill:var(--line)' }, svg).textContent = 'T T T T T ?';
        H('p', { className: 'grande', textContent: 'Hai lanciato una moneta e sono uscite cinque teste di fila. Al prossimo lancio…' }, pan);
        const svela = scommessa(['…è più facile croce: deve rifarsi', '…è più facile testa: la moneta è in serie', '…è sempre metà e metà'], scelta => {
          const via = H('button', { type: 'button', className: 'btn forte', textContent: 'Lancia 20.000 monete', onclick: () => {
            via.remove();
            const lanci = Array.from({ length: 20000 }, () => Math.random() < .5);
            let dopoT = 0, dopoC = 0;
            for (let i = 5; i < lanci.length; i++) if (lanci[i - 1] && lanci[i - 2] && lanci[i - 3] && lanci[i - 4] && lanci[i - 5]) lanci[i] ? dopoT++ : dopoC++;
            svg.innerHTML = '';
            S('text', { x: 200, y: 12, class: 'scritta', 'font-size': 18, style: 'fill:var(--soft)' }, svg).textContent = 'I primi 200 lanci: il cerchio rosso è il lancio dopo cinque teste';
            for (let r = 0; r < 10; r++) dopo(r * 70, () => {
              for (let c = 0; c < 20; c++) {
                const i = r * 20 + c, x = 29 + c * 18.5, y = 38 + r * 25, t = lanci[i];
                const serie = i >= 5 && lanci[i - 1] && lanci[i - 2] && lanci[i - 3] && lanci[i - 4] && lanci[i - 5];
                S('circle', { cx: x, cy: y, r: 8.5, 'stroke-width': serie ? 3.5 : 1.5, style: `fill:${t ? 'var(--p1-bg)' : 'var(--sheet)'};stroke:${serie ? 'var(--p2)' : 'var(--line)'}` }, svg);
                S('text', { x, y: y + 1, class: 'scritta', 'font-size': 13, style: `fill:${t ? 'var(--p1)' : 'var(--soft)'}` }, svg).textContent = t ? 'T' : 'C';
              }
            });
            dopo(800, () => {
              const tot = dopoT + dopoC;
              H('p', { textContent: `Su 20.000 lanci, cinque teste di fila sono capitate ${tot} volte. Ecco che cosa è uscito subito dopo:` }, pan);
              const bT = barra('Testa', 'var(--p1)'), bC = barra('Croce', 'var(--p2)');
              dopo(60, () => { bT(dopoT / tot); bC(dopoC / tot); });
              dopo(1100, () => {
                svela(scelta, 2);
                ui.dici('Dopo cinque teste: metà testa, metà croce.');
                spiega('La moneta non ha memoria: ogni lancio è nuovo, qualunque cosa sia uscita prima. Pensare il contrario si chiama fallacia del giocatore. Al casinò di Monte Carlo, nel 1913, alla roulette uscì il nero 26 volte di fila, e molti persero una fortuna puntando sul rosso che «doveva» arrivare.');
                visto('teste', scelta === 2);
              });
            });
          } }, pan);
        });
      }

      apri('porte');
    }
  });
})();
