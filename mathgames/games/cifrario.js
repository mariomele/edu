/* Cifrario · da Giulio Cesare ai numeri primi dei lucchetti di internet */
(() => {
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const sposta = (s, k) => s.replace(/[A-Z]/g, c => ABC[((ABC.indexOf(c) + k) % 26 + 26) % 26]);
  console.assert(sposta('ZAINO', 3) === 'CDLQR' && sposta(sposta('CIAO', 7), -7) === 'CIAO', 'cifrario: Cesare');
  const MESSAGGI = ['LA MATEMATICA E UN SUPERPOTERE', 'CI VEDIAMO AL PARCO ALLE TRE', 'LA PASSWORD E GATTO SUL TETTO', 'DOMANI PORTA LA MERENDA PER DUE', 'IL CODICE SEGRETO E SOTTO IL BANCO'];
  const DANTE = 'NEL MEZZO DEL CAMMIN DI NOSTRA VITA MI RITROVAI PER UNA SELVA OSCURA CHE LA DIRITTA VIA ERA SMARRITA';
  // [product, p, q, try primes up to]: the hint bound is the first number whose square passes the product
  const PRIMI = [[3233, 53, 61, 57], [10403, 101, 103, 102]];
  console.assert(PRIMI.every(([n, p, q, m]) => p * q === n && m * m > n && (m - 1) ** 2 <= n && p <= m), 'cifrario: lucchetti');
  const NOMI_LIV = ['Il cifrario di Cesare', 'La chiave segreta', 'Le lettere più frequenti', 'Il lucchetto dei primi'];
  const t = (svg, x, y, testo, size, colore, extra = {}) => {
    const n = S('text', { x, y, class: 'scritta', 'font-size': size, style: `fill:${colore}`, ...extra }, svg);
    n.textContent = testo; return n;
  };

  GIOCHI.push({
    id: 'cifrario', solo: true,
    nome: 'Cifrario',
    frase: 'Messaggi segreti da decifrare: la ruota di Giulio Cesare, le lettere più frequenti, il lucchetto dei numeri primi.',
    chips: ['1 giocatore', '15 minuti', 'crittografia', 'numeri primi'],
    invito: 'Livello 1 di 4',
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><circle cx="60" cy="45" r="40" style="fill:var(--sheet);stroke:var(--ink)" stroke-width="2.5"/><circle cx="60" cy="45" r="27" style="fill:var(--p2-bg);stroke:var(--ink)" stroke-width="2.5"/><circle cx="60" cy="45" r="11" style="fill:var(--sheet);stroke:var(--ink)" stroke-width="2"/><text x="60" y="13" class="scritta" font-size="13" style="fill:var(--ink)">A</text><text x="60" y="26" class="scritta" font-size="12" style="fill:var(--p2)">D</text><text x="92" y="45" class="scritta" font-size="13" style="fill:var(--ink)">B</text><text x="79" y="45" class="scritta" font-size="12" style="fill:var(--p2)">E</text><text x="28" y="45" class="scritta" font-size="13" style="fill:var(--ink)">Z</text><text x="41" y="45" class="scritta" font-size="12" style="fill:var(--p2)">C</text></svg>`,
    regole: [
      'Quattro livelli, quattro modi di nascondere un messaggio.',
      'Con la ruota di Cesare giri l\'anello interno finché il messaggio si legge.',
      'Con le lettere mescolate scegli una lettera del messaggio cifrato e scrivi quella che secondo te nasconde. Ti aiuta sapere quali lettere sono più frequenti in italiano.',
      'Con il lucchetto dei primi prova a dividere un numero finché trovi i due numeri primi che lo compongono.'
    ],
    perche: 'Per secoli i messaggi segreti si sono nascosti scambiando le lettere. Il cifrario di Cesare ha solo 25 chiavi: si prova tutte. Mescolare l\'alfabeto dà miliardi di miliardi di chiavi, ma le lettere conservano la loro frequenza, e al-Kindi, uno studioso arabo del IX secolo, insegnò a usarla per decifrare. I lucchetti di oggi (come il sistema RSA, del 1977) si basano su un fatto dell\'aritmetica: moltiplicare due numeri primi è facilissimo, scomporre il prodotto nei due primi è difficilissimo quando i numeri sono enormi.',
    viewBox: '0 0 400 300',
    avvio(svg, ui) {
      const foglio = svg.parentNode;
      const intro = H('p');
      foglio.insertBefore(intro, svg);
      const pan = H('div', { className: 'pannello' }, foglio);
      let tastiera = null;   // keydown handler of the substitution level
      const avanti = (testo, fn) => H('button', { type: 'button', className: 'btn forte', textContent: testo, onclick: fn }, pan);
      function livello(i) {
        if (tastiera) { document.removeEventListener('keydown', tastiera); tastiera = null; }
        svg.innerHTML = ''; pan.innerHTML = ''; ui.dici('');
        ui.titolo(`Livello ${i + 1} di 4 · ${NOMI_LIV[i]}`);
        [() => ruota(3, 'IL TESORO E SOTTO IL MELO', 'Giulio Cesare scriveva ai suoi generali spostando ogni lettera di tre posti: la A diventa D, la B diventa E, e così via. Qui sotto c\'è un suo messaggio. Gira l\'anello rosso finché si legge: la chiave è 3.', 1),
         () => ruota(caso(1, 25), mescola(MESSAGGI)[0], 'Stavolta la chiave è segreta. Ma le chiavi possibili sono solo 25: gira l\'anello finché il messaggio ha senso.', 2),
         sostituzione,
         () => lucchetto(0)][i]();
      }

      /* ---- the wheel: outer ring plain letters, inner ring cipher letters ---- */
      function ruota(chiave, msg, testo, prossimo) {
        intro.textContent = testo;
        const cifrato = sposta(msg, chiave);
        let k = 0, vinto = false;
        const pos = (i, r) => { const a = (i * 360 / 26 - 90) * Math.PI / 180; return [200 + r * Math.cos(a), 150 + r * Math.sin(a)]; };
        S('circle', { cx: 200, cy: 150, r: 145, 'stroke-width': 2.5, style: 'fill:var(--sheet);stroke:var(--ink)' }, svg);
        [...ABC].forEach((c, i) => { const [x, y] = pos(i, 129); t(svg, x, y, c, 21, 'var(--ink)', { transform: `rotate(${i * 360 / 26} ${x} ${y})` }); });
        const anello = S('g', {}, svg);
        anello.style.transformOrigin = '200px 150px'; anello.style.transition = 'transform .35s cubic-bezier(.2,.7,.3,1)';
        S('circle', { cx: 200, cy: 150, r: 113, 'stroke-width': 2.5, style: 'fill:var(--p2-bg);stroke:var(--ink)' }, anello);
        [...ABC].forEach((c, i) => { const [x, y] = pos(i, 98); t(anello, x, y, c, 18, 'var(--p2)', { transform: `rotate(${i * 360 / 26} ${x} ${y})` }); });
        S('circle', { cx: 200, cy: 150, r: 54, 'stroke-width': 2, style: 'fill:var(--sheet);stroke:var(--ink)' }, svg);
        t(svg, 200, 136, 'chiave', 18, 'var(--soft)');
        const num = t(svg, 200, 166, '0', 40, 'var(--p2)');
        H('p', { innerHTML: `Messaggio cifrato: <b style="color:var(--p2);letter-spacing:.08em">${cifrato}</b>` }, pan);
        const letto = H('p', { className: 'grande', style: 'letter-spacing:.06em' }, pan);
        const box = H('div', { className: 'scelte' }, pan);
        const gira = d => {
          k += d;
          const kk = ((k % 26) + 26) % 26;
          anello.style.transform = `rotate(${-k * 360 / 26}deg)`;
          num.textContent = kk;
          letto.textContent = sposta(cifrato, -kk);
          if (kk === chiave && !vinto) {
            vinto = true;
            ui.dici(`Decifrato! La chiave era ${chiave}.`);
            H('p', { className: 'spiega', textContent: prossimo === 1 ? 'Ogni lettera rossa, letta sull\'anello nero, torna quella vera. Con la chiave giusta il messaggio si legge.' : 'Con solo 25 chiavi possibili basta provarle tutte, una dopo l\'altra: un cifrario così si rompe in un minuto. Serve qualcosa di più difficile.' }, pan);
            avanti('Avanti', () => livello(prossimo));
          }
        };
        H('button', { type: 'button', className: 'btn', textContent: '◀ Gira', onclick: () => gira(-1) }, box);
        H('button', { type: 'button', className: 'btn', textContent: 'Gira ▶', onclick: () => gira(1) }, box);
        gira(0);
      }

      /* ---- substitution: a shuffled alphabet, broken by letter frequency ---- */
      function sostituzione() {
        intro.textContent = 'Ora le lettere sono mescolate a caso: ogni lettera è sostituita sempre dalla stessa altra lettera, ma senza un ordine. Le chiavi possibili sono più di un miliardo di miliardi. Però in italiano alcune lettere si usano molto più di altre, e nel messaggio cifrato si vede. Tocca una barra e scrivi la lettera che secondo te nasconde.';
        const perm = mescola([...ABC]);
        const cifrato = DANTE.replace(/[A-Z]/g, c => perm[ABC.indexOf(c)]);
        const conta = {};
        for (const c of cifrato) if (c !== ' ') conta[c] = (conta[c] || 0) + 1;
        const lettere = Object.keys(conta).sort((a, b) => conta[b] - conta[a] || a.localeCompare(b));
        const vera = Object.fromEntries(lettere.map(c => [c, ABC[perm.indexOf(c)]]));
        const scelta = {};
        let sel = lettere[0], fatto = false;
        const max = conta[lettere[0]], w = 344 / lettere.length;
        H('p', { innerHTML: `Messaggio cifrato: <b style="color:var(--p2);letter-spacing:.06em">${cifrato}</b>` }, pan);
        const letto = H('p', { className: 'grande', style: 'letter-spacing:.06em' }, pan);
        H('p', { innerHTML: 'In italiano le lettere più usate sono, in ordine: <b>E A I O N L R T S C</b>.' }, pan);
        const tasti = H('div', { className: 'scelte' }, pan);
        [...ABC].forEach(c => H('button', { type: 'button', className: 'btn', textContent: c, style: 'padding:6px 0;width:42px;text-align:center', onclick: () => assegna(c) }, tasti));
        const az = H('div', { className: 'scelte' }, pan);
        H('button', { type: 'button', className: 'btn', textContent: 'Aiutino: svela una lettera', onclick: () => { const c = lettere.find(x => scelta[x] !== vera[x]); if (c) { sel = c; assegna(vera[c]); } } }, az);
        function disegna() {
          svg.innerHTML = '';
          t(svg, 200, 16, 'Quante volte compare ogni lettera nel messaggio cifrato', 16, 'var(--soft)');
          lettere.forEach((c, i) => {
            const x = 28 + i * w, h = conta[c] / max * 170, g = S('g', {}, svg);
            S('rect', { x: x + 2, y: 220 - h, width: w - 4, height: h, rx: 3, 'stroke-width': c === sel ? 3.5 : 1.5, style: `fill:${c === sel ? 'var(--p2)' : 'var(--p2-bg)'};stroke:var(--p2)` }, g);
            t(g, x + w / 2, 210 - h, String(conta[c]), 13, 'var(--soft)');
            t(g, x + w / 2, 240, c, 20, 'var(--p2)');
            t(g, x + w / 2, 272, scelta[c] || '?', 22, scelta[c] ? 'var(--p1)' : 'var(--line)');
            S('rect', { x, y: 30, width: w, height: 260, class: 'hit' }, g);
            mossa(g, `Lettera cifrata ${c}, compare ${conta[c]} volte${scelta[c] ? ', secondo te è ' + scelta[c] : ''}`, () => { sel = c; disegna(); });
          });
          t(svg, 14, 240, '🔒', 14, 'var(--p2)'); t(svg, 14, 272, '✎', 16, 'var(--p1)');
          letto.textContent = cifrato.replace(/[A-Z]/g, c => scelta[c] || '_');
        }
        function assegna(L) {
          if (fatto || !sel) return;
          for (const c in scelta) if (scelta[c] === L) delete scelta[c];   // one plain letter for one cipher letter
          scelta[sel] = L;
          sel = lettere.find(c => !scelta[c]) || sel;
          disegna();
          if (lettere.every(c => scelta[c] === vera[c])) {
            fatto = true;
            tasti.querySelectorAll('button').forEach(x => x.disabled = true); az.querySelectorAll('button').forEach(x => x.disabled = true);
            ui.dici('Decifrato! È l\'inizio della Divina Commedia.');
            H('p', { className: 'spiega', textContent: 'Le lettere più alte del grafico erano quasi certamente vocali: è questa l\'analisi delle frequenze. Funziona meglio con messaggi lunghi, ed è il motivo per cui i cifrari a sostituzione non bastano più da secoli.' }, pan);
            avanti('Avanti', () => livello(3));
          } else if (lettere.every(c => scelta[c])) ui.dici('Hai assegnato tutte le lettere, ma qualcosa non torna: rileggi il messaggio.');
        }
        tastiera = e => {
          if (!svg.isConnected) { document.removeEventListener('keydown', tastiera); return; }
          if (e.ctrlKey || e.metaKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
          const L = e.key.toUpperCase();
          if (L.length === 1 && ABC.includes(L)) { e.preventDefault(); assegna(L); }
        };
        document.addEventListener('keydown', tastiera);
        disegna();
      }

      /* ---- the prime lock: multiplying is easy, going back is hard ---- */
      function lucchetto(j) {
        const [n, p, q, m] = PRIMI[j];
        ui.titolo(`Livello 4 di 4 · ${NOMI_LIV[3]}${j ? ' (secondo)' : ''}`);
        svg.innerHTML = ''; pan.innerHTML = ''; ui.dici('');
        intro.textContent = j ? `Un lucchetto più grande: ${n}. Anche questo è il prodotto di due numeri primi.` : `I lucchetti di internet usano due numeri primi. Moltiplicarli è facile: 47 × 59 fa 2773, un attimo con la calcolatrice. Tornare indietro è difficile: trova i due numeri primi che moltiplicati fanno ${n}.`;
        const arco = S('path', { d: 'M150 128V86a50 50 0 0 1 100 0V128', 'stroke-width': 16, 'stroke-linecap': 'round', style: 'fill:none;stroke:var(--soft)' }, svg);
        arco.style.transition = 'transform .6s cubic-bezier(.2,.7,.3,1)';
        S('rect', { x: 110, y: 120, width: 180, height: 140, rx: 16, 'stroke-width': 3, style: 'fill:var(--p1-bg);stroke:var(--ink)' }, svg);
        t(svg, 200, 178, n.toLocaleString('it-IT'), 52, 'var(--p1)');
        const sotto = t(svg, 200, 228, '= ? × ?', 26, 'var(--soft)');
        H('p', { className: 'spiega', textContent: `Non serve provare tutti i numeri: basta provare 2, 3, 5, 7, 11, 13, … cioè i numeri primi, fino a ${m}, perché ${m} × ${m} è già più di ${n}.` }, pan);
        const riga = H('div', { className: 'scelte' }, pan);
        const campo = H('input', { type: 'number', className: 'campo-num', min: 2, inputMode: 'numeric', placeholder: 'es. 7' }, riga);
        campo.setAttribute('aria-label', `Per quale numero divido ${n}?`);
        const prova = H('button', { type: 'button', className: 'btn forte', textContent: 'Dividi', onclick: dividi }, riga);
        campo.addEventListener('keydown', e => { if (e.key === 'Enter') dividi(); });
        const diario = H('p', { style: 'color:var(--soft)' }, pan);
        const fatti = [];
        let tentativi = 0;
        function dividi() {
          const d = Math.floor(+campo.value);
          if (!(d > 1 && d < n)) return ui.dici(`Scrivi un numero tra 2 e ${n - 1}.`);
          tentativi++;
          if (n % d) {
            ui.dici(`${n} : ${d} = ${(n / d).toLocaleString('it-IT', { maximumFractionDigits: 2 })}. Non è intero: ${d} non va.`);
            fatti.push(d); diario.textContent = 'Già provati: ' + fatti.join(', ');
            campo.select(); return;
          }
          prova.disabled = campo.disabled = true;
          arco.style.transform = 'translateY(-30px)'; arco.style.stroke = 'var(--p1)';
          sotto.textContent = `= ${p} × ${q}`; sotto.style.fill = 'var(--p1)';
          ui.dici(`${n} : ${d} = ${n / d}. Aperto in ${tentativi} ${tentativi === 1 ? 'tentativo' : 'tentativi'}!`);
          if (!j) return avanti('Prova un lucchetto più grande', () => lucchetto(1));
          H('p', { className: 'spiega', textContent: 'I lucchetti veri, come quelli che proteggono i pagamenti online, usano numeri primi con centinaia di cifre. Moltiplicarli è questione di un attimo; trovare i due primi partendo dal prodotto richiederebbe ai computer di oggi un tempo lunghissimo. Tutta la sicurezza sta in questa differenza.' }, pan);
          ui.fine('Codice violato');
        }
      }

      livello(0);
    }
  });
})();
