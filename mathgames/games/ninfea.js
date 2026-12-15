/* Ninfea · crescita esponenziale: ogni notte le ninfee raddoppiano */
(() => {
  // lily pad spots: a hex grid inside the pond
  const CX = 200, CY = 145, RX = 182, RY = 120, PASSO = 19, R = 10.5;
  const POSTI = [];
  for (let y = CY - RY, r = 0; y <= CY + RY; y += PASSO * .866, r++)
    for (let x = CX - RX + (r % 2) * PASSO / 2; x <= CX + RX; x += PASSO)
      if (((x - CX) / (RX - 10)) ** 2 + ((y - CY) / (RY - 10)) ** 2 <= 1) POSTI.push([x, y]);
  const pct = (c, cifre = 1) => (c * 100).toLocaleString('it-IT', c >= .01 ? { maximumFractionDigits: cifre } : { maximumSignificantDigits: 2 }) + '%';
  console.assert(pct(.5) === '50%' && pct(2 ** -20) === '0,000095%', 'ninfea: percentuali');
  // the latest day you can call: coverage when the gardener arrives must not pass one half
  const ultimoGiorno = (pieno, ritardo) => pieno - 1 - ritardo;
  console.assert(2 ** (ultimoGiorno(28, 3) + 3 - 28) === .5, 'ninfea: chiamata giusta → metà stagno all\'arrivo');

  GIOCHI.push({
    id: 'ninfea', solo: true,
    nome: 'Ninfea',
    frase: 'Le ninfee raddoppiano ogni notte. Quando chiami il giardiniere? Lo stagno sembra vuoto fino all\'ultimo.',
    chips: ['1 giocatore', '5 minuti', 'esponenziali', 'raddoppi'],
    invito: 'Salva i pesci dello stagno',
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="48" rx="54" ry="34" style="fill:var(--p1-bg);stroke:var(--p1)" stroke-width="2.5"/><g style="fill:var(--erba);stroke:var(--ink)" stroke-width="1.5">${[[40, 40, 9], [56, 50, 7], [44, 58, 5], [62, 36, 4], [74, 52, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><circle cx="40" cy="40" r="3" style="fill:var(--p2)"/><text x="98" y="18" class="scritta" font-size="18" style="fill:var(--p2)">×2</text></svg>`,
    regole: [
      'Nello stagno è nata una ninfea. Ogni notte le ninfee raddoppiano: domani coprono il doppio di oggi.',
      'Ogni giorno con lo stagno sano i visitatori ti lasciano una moneta.',
      'Se le ninfee coprono più di metà dello stagno, i pesci restano senza luce e senza aria: perdi tutte le monete.',
      'Il giardiniere toglie tutte le ninfee, ma arriva qualche giorno dopo la chiamata. Chiamalo il più tardi possibile, ma non troppo tardi.'
    ],
    perche: 'Quando una cosa raddoppia a ogni passo, per tanto tempo sembra non succedere niente e poi succede tutto insieme. Il giorno prima che lo stagno sia pieno, è pieno solo a metà; quattro giorni prima ne è coperto un sedicesimo e sembra quasi vuoto. Per questo con le crescite esponenziali (un contagio, un debito con gli interessi, il riso raddoppiato sulle caselle della scacchiera) bisogna fare il conto e non fidarsi degli occhi: chi aspetta di vedere il problema, arriva tardi.',
    viewBox: '0 0 400 290',
    avvio(svg, ui) {
      const pan = H('div', { className: 'pannello' }, svg.parentNode);
      const PIENO = caso(24, 30), RITARDO = caso(2, 4);
      const cop = d => Math.min(1, 2 ** (d - PIENO));
      let giorno = 1, monete = 0, chiamato = 0, finito = false;
      // lilies spread outward from a random first spot
      const [sx, sy] = POSTI[caso(0, POSTI.length - 1)];
      const ordine = POSTI.map(([x, y], i) => [x, y, Math.hypot(x - sx, y - sy) + (i * 37 % 13)]).sort((a, b) => a[2] - b[2]);
      const pesci = Array.from({ length: 4 }, () => { const [x, y] = POSTI[caso(0, POSTI.length - 1)]; return [x, y, caso(0, 1) ? 1 : -1]; });

      S('ellipse', { cx: CX, cy: CY, rx: RX, ry: RY, 'stroke-width': 3, style: 'fill:var(--p1-bg);stroke:var(--p1)' }, svg);
      const gPesci = S('g', {}, svg), gNinfee = S('g', {}, svg);
      const scritta = S('text', { x: 200, y: 282, class: 'scritta', 'font-size': 22, style: 'fill:var(--ink)' }, svg);
      function disegna(morti) {
        gPesci.innerHTML = '';
        pesci.forEach(([x, y, v]) => S('path', { d: `M${x - 9 * v} ${y}q${9 * v}-8 ${18 * v} 0q${-9 * v} 8 ${-18 * v} 0m${-1 * v} 0l${-6 * v}-5v10z`, 'stroke-width': 1.5, style: `fill:${morti ? 'var(--line)' : 'var(--p2)'};stroke:var(--ink)`, transform: morti ? `rotate(180 ${x} ${y})` : '' }, gPesci));
        gNinfee.innerHTML = '';
        const quante = cop(giorno) * ordine.length, intere = Math.floor(quante);
        for (let i = 0; i < Math.min(intere + 1, ordine.length); i++) {
          // the last pad grows from a speck: below one pad the pond really does look empty
          const r = i < intere ? R : R * Math.sqrt(quante - intere), [x, y] = ordine[i];
          if (r < .6) { if (i === 0) S('circle', { cx: x, cy: y, r: .8, style: 'fill:var(--erba)' }, gNinfee); continue; }
          S('path', { d: `M${x} ${y}L${x + r} ${y - r * .35}A${r} ${r} 0 1 1 ${x + r} ${y + r * .35}Z`, 'stroke-width': 1.2, style: 'fill:var(--erba);stroke:var(--ink)' }, gNinfee);
          if (i % 9 === 0 && r > 6) S('circle', { cx: x - 2, cy: y, r: 3, style: 'fill:var(--p2-bg);stroke:var(--p2)' }, gNinfee);
        }
        scritta.textContent = `Giorno ${giorno} · ninfee ${pct(cop(giorno))} dello stagno`;
      }

      const info = H('p', { className: 'grande' }, pan);
      const diario = H('p', { style: 'color:var(--soft)' }, pan);
      const box = H('div', { className: 'scelte' }, pan);
      const bGiorno = H('button', { type: 'button', className: 'btn', textContent: 'Passa un giorno', onclick: () => passa() }, box);
      const bChiama = H('button', { type: 'button', className: 'btn forte', textContent: `Chiama il giardiniere (arriva dopo ${RITARDO} giorni)`, onclick: chiama }, box);
      const storia = [];
      function aggiorna() {
        info.innerHTML = `Monete: <b>${monete}</b>` + (chiamato ? ` · il giardiniere arriva il giorno ${chiamato + RITARDO}` : '');
        diario.textContent = 'Diario: ' + storia.slice(-4).join(' → ');
      }
      function passa() {
        if (finito) return;
        giorno++;
        storia.push(`giorno ${giorno}: ${pct(cop(giorno))}`);
        if (cop(giorno) > .5) { disegna(true); aggiorna(); return fine(false); }
        monete++;
        disegna(); aggiorna();
        ui.dici(giorno === 2 ? 'Le ninfee sono raddoppiate. Lo stagno però sembra ancora vuoto.' : `Ieri ${pct(cop(giorno - 1))}, oggi ${pct(cop(giorno))}.`);
        if (chiamato && giorno === chiamato + RITARDO) return fine(true);
        if (chiamato) setTimeout(() => svg.isConnected && passa(), 900);
      }
      function chiama() {
        chiamato = giorno; bChiama.disabled = bGiorno.disabled = true;
        ui.dici(`Hai chiamato il giardiniere il giorno ${giorno}, con lo stagno coperto al ${pct(cop(giorno))}.`);
        aggiorna();
        setTimeout(() => svg.isConnected && passa(), 900);
      }
      function fine(salvi) {
        finito = true; bChiama.disabled = bGiorno.disabled = true;
        const meglio = ultimoGiorno(PIENO, RITARDO), max = meglio + RITARDO - 1;
        if (!salvi) monete = 0;
        else { gNinfee.innerHTML = ''; scritta.textContent = `Giorno ${giorno} · stagno pulito`; }
        info.innerHTML = salvi ? `Il giardiniere ha pulito lo stagno. Monete: <b>${monete}</b> su ${max} possibili.` : 'Le ninfee hanno coperto più di metà dello stagno: i pesci stanno male e i visitatori se ne vanno. Monete: <b>0</b>.';
        ui.dici(salvi ? (chiamato === meglio ? 'Perfetto: l\'hai chiamato proprio l\'ultimo giorno utile.' : `Pesci salvi! Potevi aspettare fino al giorno ${meglio}.`) : `Troppo tardi: andava chiamato entro il giorno ${meglio}.`);
        H('p', { className: 'spiega', textContent: `Il giorno giusto era il ${meglio}: lo stagno era coperto solo al ${pct(cop(meglio), 3)}, sembrava quasi vuoto. Con ${RITARDO} giorni di attesa le ninfee raddoppiano ${RITARDO} volte, cioè diventano ${2 ** RITARDO} volte tante: ${pct(cop(meglio), 3)} × ${2 ** RITARDO} = ${pct(cop(meglio + RITARDO))}.` }, pan);
        // the whole curve: flat for weeks, then a wall
        const fino = Math.min(PIENO, giorno), xs = d => 30 + (d - 1) / (fino - 1) * 350, ys = c => 150 - c * 130;
        const pts = Array.from({ length: fino }, (_, i) => `${xs(i + 1).toFixed(1)},${ys(cop(i + 1)).toFixed(1)}`).join(' ');
        H('div', { innerHTML: `<svg viewBox="0 0 400 180" role="img" aria-label="Curva delle ninfee giorno per giorno"><line x1="30" y1="150" x2="385" y2="150" style="stroke:var(--ink)" stroke-width="2"/><line x1="30" y1="${ys(.5)}" x2="385" y2="${ys(.5)}" style="stroke:var(--p2)" stroke-dasharray="6 5" stroke-width="1.5"/><text x="34" y="${ys(.5) - 9}" class="scritta" text-anchor="start" style="fill:var(--p2);text-anchor:start" font-size="16">metà stagno</text><polyline points="${pts}" fill="none" style="stroke:var(--erba)" stroke-width="4" stroke-linejoin="round"/>${chiamato ? `<circle cx="${xs(chiamato)}" cy="${ys(cop(chiamato))}" r="6" style="fill:var(--p1)"/><text x="${xs(chiamato)}" y="170" class="scritta" font-size="15" style="fill:var(--p1)">chiamata</text>` : ''}<text x="48" y="170" class="scritta" font-size="15" style="fill:var(--soft)">giorno 1</text><text x="370" y="170" class="scritta" font-size="15" style="fill:var(--soft)">giorno ${fino}</text></svg>` }, pan);
        ui.fine(salvi ? `${monete} monete` : 'Stagno perso');
      }
      storia.push(`giorno 1: ${pct(cop(1))}`);
      disegna(); aggiorna();
      ui.dici('Le ninfee raddoppiano ogni notte. Passa i giorni e chiama il giardiniere al momento giusto.');
    }
  });
})();
