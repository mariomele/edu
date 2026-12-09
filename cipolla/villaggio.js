/* Il Villaggio: modalità di gestione per Il Gioco di Cipolla (it + en, scelta da <html lang>) */
(()=>{
const EN=document.documentElement.lang==='en',KEY=EN?'village':'villaggio';
const sec=document.getElementById('v-'+KEY);if(!sec)return;

const L=EN?{
  h1:`The Village`,
  lead:`Run a village where everyone has a secret type. Watch what they do, work out who is who, and build the windmill before the harvest festival.`,
  day:`Day`,of:`of`,grano:`Grain`,legna:`Wood`,joy:`Happiness`,
  pause:`Pause`,play:`Play`,fast:`Fast`,
  hint:`Tap an empty meadow to build, tap a villager to give them a job.`,
  introK:`New mode`,introH:`Welcome, village chief!`,
  intro:`Everyone in your village has a secret type: intelligent, helpless, bandit or stupid. You can't tell by looking at them. You have to watch what they do.`,
  steps:[`Give everyone a job: forest, field or building site.`,`Watch the little labels: <b>for self</b> and <b>for all</b>, plus or minus.`,`When you've worked out who is who, write it on their card. Send away the ones who cause damage. But careful: sending away a good person makes everyone sad.`],
  introNote:`Every evening each villager eats 2 grain. Build the windmill by the end of day 10!`,
  start:`Start the game`,
  goal:`Goal: build the windmill by the end of day 10.`,
  goalNo:`No windmill yet. Choose a meadow and build it when you have 40 wood.`,
  goalOn:`Windmill under construction`,
  people:`Villagers`,diary:`Village diary`,buildBtn:`Build something`,
  jobs:{bosco:`Forest`,campo:`Field`,build:`Site`,riposo:`Resting`},
  bn:{campo:`Field`,casa:`House`,pozzo:`Well`,mulino:`Windmill`,granaio:`Granary`},
  bd:{campo:`Two villagers grow grain here.`,casa:`Two beds: new people move in.`,pozzo:`+1 happiness every morning.`,mulino:`The goal of the game!`,granaio:`The whole village's grain and wood.`},
  site:`Site`,buildHere:`Build here`,needWood:`Not enough wood`,already:`Already built`,wood:`wood`,
  self:`self`,all:`all`,
  job:`Job`,seen:n=>`What they've done so far (${n})`,seenNone:`Nothing yet. Give them a job and watch.`,
  forSelf:`for self`,forAll:`for all`,
  guess:`You think they are…`,exile:`Send away`,exileSure:`Sure? Tap again`,back:`Villagers`,
  workers:`Working here`,nobody:`Nobody yet`,progress:`Progress`,
  stock:(g,w)=>`In stock: ${g} grain and ${w} wood.`,
  lives:`Who lives here`,
  T:{I:`Intelligent`,H:`Helpless`,B:`Bandit`,S:`Stupid`},
  M:{I:`Lumo`,H:`Woolly`,B:`Masky`,S:`Muddle`},
  act:{
    campo:{I:n=>`${n} harvests the grain and keeps a handful for themself.`,H:n=>`${n} works twice as hard and gives their snack away.`,B:n=>`${n} slips some grain into their own bag.`,S:n=>`${n} chases a butterfly across the field and flattens the wheat.`},
    bosco:{I:n=>`${n} cuts wood and keeps a twig for their fireplace.`,H:n=>`${n} carries logs for everyone and hurts a hand.`,B:n=>`${n} hides a log behind their house.`,S:n=>`${n} rolls the logs into the river. Bye-bye, wood.`},
    build:{I:n=>`${n} finds a faster way to fit the beams.`,H:n=>`${n} builds in the rain and catches a cold.`,B:n=>`${n} takes some of the site's wood home.`,S:n=>`${n} pulls out a beam "to see if it holds". It didn't.`},
    riposo:{B:n=>`${n} peeks into the granary and leaves with a full bag.`,S:n=>`${n} gets bored and opens the hen pen. The grain is everywhere.`}
  },
  arrive:n=>`${n} moves into the village.`,leave:n=>`${n} is unhappy and leaves the village.`,
  eat:(n,m)=>m?`Dinner: ${n} villagers, but ${m} go to bed hungry.`:`Dinner for ${n}. Everyone has eaten.`,
  morning:d=>`Day ${d} begins.`,done:b=>`${b} finished!`,
  exiled:(n,good)=>good?`${n} leaves. The village is sorry: they were a good person.`:`${n} leaves. The village breathes a sigh of relief.`,
  placed:b=>`New site: ${b}. Send someone to build it.`,
  tips:{
    B:`A bandit gains at others' expense. At least they have a plan: you can defend yourself.`,
    S:`Law 3: the stupid one harms others without gaining anything. Often they lose out too.`,
    L1:`Law 1: there are always more stupid people than you think. Count yours carefully!`,
    L2:`Law 2: looks tell you nothing. Watch what someone does, not what they look like.`,
    L4:`Law 4: you knew it, yet you kept them on the job. People always underestimate the damage a stupid person can do.`,
    L5:`Law 5: the stupid one is the most dangerous of all. They cause damage even when they're not working.`
  },
  endWin:`The windmill turns! Harvest festival!`,endTime:`Day 10 is over and there's no windmill.`,endJoy:`The village is too sad: everyone leaves.`,
  reveal:`Here's who was who`,revealCap:`Each villager sits where their actions put them: gains for self across, gains for all up and down.`,
  was:`was`,guessed:`your guess`,noGuess:`no guess`,gone:`sent away`,left:`left`,
  stars:[`Windmill built`,`Happy village`,`Good detective`],
  again:`Play again`,laws:`The 5 laws`,
  axS:`for self`,axA:`for all`,
  mill:`Windmill`
}:{
  h1:`Il Villaggio`,
  lead:`Guida un villaggio dove ognuno ha un tipo segreto. Guarda cosa fanno, scopri chi è chi e costruisci il mulino prima della festa del raccolto.`,
  day:`Giorno`,of:`di`,grano:`Grano`,legna:`Legna`,joy:`Felicità`,
  pause:`Pausa`,play:`Avanti`,fast:`Veloce`,
  hint:`Tocca un prato vuoto per costruire, tocca un abitante per dargli un lavoro.`,
  introK:`Nuova modalità`,introH:`Benvenuto, capo villaggio!`,
  intro:`Nel tuo villaggio ognuno ha un tipo segreto: intelligente, sprovveduto, bandito o stupido. Dall'aspetto non si capisce: bisogna guardare cosa fa.`,
  steps:[`Dai un lavoro a ognuno: bosco, campo o cantiere.`,`Guarda le scritte che compaiono: <b>per sé</b> e <b>per tutti</b>, più o meno.`,`Quando hai capito chi è chi, scrivilo nella sua scheda. Chi fa danni, mandalo via. Ma attento: cacciare una brava persona rende tristi tutti.`],
  introNote:`Ogni sera ogni abitante mangia 2 grano. Costruisci il mulino entro la fine del giorno 10!`,
  start:`Inizia la partita`,
  goal:`Obiettivo: costruisci il mulino entro la fine del giorno 10.`,
  goalNo:`Il mulino non c'è ancora. Scegli un prato e costruiscilo quando hai 40 legna.`,
  goalOn:`Mulino in costruzione`,
  people:`Abitanti`,diary:`Diario del villaggio`,buildBtn:`Costruisci qualcosa`,
  jobs:{bosco:`Bosco`,campo:`Campo`,build:`Cantiere`,riposo:`Riposo`},
  bn:{campo:`Campo`,casa:`Casa`,pozzo:`Pozzo`,mulino:`Mulino`,granaio:`Granaio`},
  bd:{campo:`Ci lavorano 2 abitanti e fanno grano.`,casa:`Due letti: arriva gente nuova.`,pozzo:`+1 felicità ogni mattina.`,mulino:`L'obiettivo della partita!`,granaio:`Il grano e la legna di tutto il villaggio.`},
  site:`Cantiere`,buildHere:`Costruisci qui`,needWood:`Manca legna`,already:`Già costruito`,wood:`legna`,
  self:`per sé`,all:`per tutti`,
  job:`Lavoro`,seen:n=>`Cosa ha fatto finora (${n})`,seenNone:`Ancora niente. Dagli un lavoro e guarda.`,
  forSelf:`per sé`,forAll:`per tutti`,
  guess:`Secondo te è…`,exile:`Manda via`,exileSure:`Sicuro? Tocca ancora`,back:`Abitanti`,
  workers:`Ci lavorano`,nobody:`Ancora nessuno`,progress:`Avanzamento`,
  stock:(g,w)=>`In magazzino: ${g} grano e ${w} legna.`,
  lives:`Chi ci abita`,
  T:{I:`Intelligente`,H:`Sprovveduto`,B:`Bandito`,S:`Stupido`},
  M:{I:`Lumo`,H:`Pecorino`,B:`Mascherino`,S:`Pasticcio`},
  act:{
    campo:{I:n=>`${n} miete il grano e ne tiene un pugno per sé.`,H:n=>`${n} lavora il doppio e regala la sua merenda agli altri.`,B:n=>`${n} infila un po' di grano nella sua borsa, di nascosto.`,S:n=>`${n} insegue una farfalla in mezzo al campo e calpesta le spighe.`},
    bosco:{I:n=>`${n} taglia legna e si tiene un rametto per il camino.`,H:n=>`${n} porta i tronchi per tutti e si fa male a una mano.`,B:n=>`${n} nasconde un tronco dietro casa sua.`,S:n=>`${n} fa rotolare i tronchi nel fiume. Ciao ciao, legna.`},
    build:{I:n=>`${n} trova un modo più veloce per montare le travi.`,H:n=>`${n} costruisce sotto la pioggia e si prende il raffreddore.`,B:n=>`${n} si porta a casa un po' di legna del cantiere.`,S:n=>`${n} toglie una trave «per vedere se regge». Non reggeva.`},
    riposo:{B:n=>`${n} sbircia nel granaio e se ne va con la borsa piena.`,S:n=>`${n} si annoia e apre il recinto delle galline. Grano dappertutto.`}
  },
  arrive:n=>`${n} viene ad abitare nel villaggio.`,leave:n=>`${n} è scontento e lascia il villaggio.`,
  eat:(n,m)=>m?`Cena: ${n} abitanti, ma ${m} vanno a letto a pancia vuota.`:`Cena per ${n}. Hanno mangiato tutti.`,
  morning:d=>`Comincia il giorno ${d}.`,done:b=>`${b} finito!`,
  exiled:(n,good)=>good?`${n} se ne va. Il villaggio è dispiaciuto: era una brava persona.`:`${n} se ne va. Il villaggio tira un sospiro di sollievo.`,
  placed:b=>`Nuovo cantiere: ${b}. Manda qualcuno a costruire.`,
  tips:{
    B:`Il bandito ci guadagna a spese degli altri. Almeno ha un piano: ti puoi difendere.`,
    S:`3ª legge: lo stupido fa danni agli altri senza guadagnarci niente. Spesso ci rimette pure lui.`,
    L1:`1ª legge: gli stupidi sono sempre più di quanti pensi. Conta bene i tuoi!`,
    L2:`2ª legge: l'aspetto non dice niente. Guarda cosa fa una persona, non com'è fatta.`,
    L4:`4ª legge: lo sapevi, eppure l'hai lasciato al lavoro. Tutti sottovalutano i danni che può fare uno stupido.`,
    L5:`5ª legge: lo stupido è il più pericoloso di tutti. Fa danni anche quando non lavora.`
  },
  endWin:`Il mulino gira! Festa del raccolto!`,endTime:`Il giorno 10 è finito e il mulino non c'è.`,endJoy:`Il villaggio è troppo triste: se ne vanno tutti.`,
  reveal:`Ecco chi era chi`,revealCap:`Ogni abitante sta dove l'hanno messo le sue azioni: in orizzontale quanto ci hanno guadagnato loro, in verticale quanto gli altri.`,
  was:`era`,guessed:`secondo te`,noGuess:`non indovinato`,gone:`mandato via`,left:`andato via`,
  stars:[`Mulino costruito`,`Villaggio felice`,`Bravo detective`],
  again:`Rigioca`,laws:`Le 5 leggi`,
  axS:`per sé`,axA:`per tutti`,
  mill:`Mulino`
};

const $=(s,r=document)=>r.querySelector(s);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const T=40,COLS=12,DAY=36,NIGHT=28,TICK=6,WALK=55,LAST=10;
const TY=['I','H','B','S'],QC={I:'var(--I)',H:'var(--H)',B:'var(--B)',S:'var(--S)'};
const EFF={I:[1,2],H:[-1,3],B:[2,-1],S:[-1,-2]};// [per sé, per tutti]
const COST={campo:8,casa:12,pozzo:8,mulino:40},WORK={campo:8,casa:10,pozzo:6,mulino:50},EAT=2;
const NAMES=['Ada','Bruno','Ciro','Dora','Elio','Fede','Gaia','Ivo','Lia','Mirko','Nina','Otto','Pia','Rino','Sole','Teo','Ugo','Vera','Zeno','Alba','Remo','Iris'];
const COLS_V=['#b07cff','#ff8fc8','#4fd1c5','#c08a5a','#9aa94a','#7a8cff','#f28c50','#d6b4fc','#8fd3ff','#e8b04a'];
const pick=()=>{const r=Math.random();return r<.3?'I':r<.5?'H':r<.7?'B':'S'};// 1ª legge: gli stupidi sono tanti

/* stile e icone, condivisi da it e en */
document.head.insertAdjacentHTML('beforeend',`<style>
.vg{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:22px;align-items:start;margin-top:14px}
@media(max-width:900px){.vg{grid-template-columns:minmax(0,1fr)}}
.vmap svg.map{width:100%;height:auto;display:block;border-radius:16px;touch-action:manipulation;cursor:pointer;user-select:none;-webkit-user-select:none}
.hud{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin-bottom:10px;font-weight:800}
.hud .res{display:inline-flex;gap:6px;align-items:center;font-variant-numeric:tabular-nums}.hud .res svg{width:24px;height:24px}
.hud .dname{font:700 19px Fredoka,sans-serif}
.spd{display:flex;gap:4px;margin-left:auto}
.pill{font:800 15px Nunito,sans-serif;border:2px solid var(--line);background:var(--panel);color:var(--ink);border-radius:999px;padding:8px 14px;min-height:44px;cursor:pointer;transition:transform var(--dur) var(--ease-out)}
.pill:hover:not(:disabled){transform:translateY(-2px)}.pill[aria-pressed=true]{background:var(--y);border-color:var(--y);color:var(--on)}.pill:disabled{opacity:.45;cursor:default}
.vtags .pill[aria-pressed=true]{background:var(--c);border-color:var(--c)}
.dayb{flex-basis:100%;height:10px;background:var(--line);border-radius:9px;overflow:hidden}.dayb i{display:block;height:100%;background:var(--y);border-radius:9px}.dayb.night i{background:var(--H)}
.vil{cursor:pointer}.vil .ring{fill:none;stroke:none}.vil.sel .ring{stroke:#ffd23f;stroke-width:3}
.vil.wk .bob{animation:bob .5s ease-in-out infinite alternate}@keyframes bob{to{transform:translateY(-2px)}}
.fl{font:800 11px Nunito,sans-serif;paint-order:stroke;stroke:#fff;stroke-width:3.5px;stroke-linejoin:round;animation:fl 1.9s var(--ease-out) forwards}
@keyframes fl{0%{opacity:0;transform:translateY(4px)}12%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0;transform:translateY(-16px)}}
.blades{animation:spin 2.6s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.tsel{fill:none;stroke:#ffd23f;stroke-width:3;stroke-dasharray:6 4}
.vlist{list-style:none;padding:0;margin:6px 0 16px;display:grid;gap:6px}
.vrow{width:100%;display:grid;grid-template-columns:42px minmax(0,1fr) auto;gap:10px;align-items:center;text-align:left;background:var(--tint);border:2px solid transparent;border-radius:14px;padding:6px 10px;min-height:54px;font:inherit;color:inherit;cursor:pointer}
.vrow:hover{border-color:var(--line)}.vrow b{display:block;font-size:17px}.vrow span{color:var(--soft);font-size:14px;font-weight:800}
.vrow .chip{margin:0;font-size:13px;padding:4px 10px}
.vlog{list-style:none;padding:0;margin:4px 0 0;display:grid;gap:6px;font-size:15px;color:var(--soft)}.vlog li:first-child{color:var(--ink);font-weight:800}
.vjobs,.vtags{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px}
.vhead{display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;align-items:center;margin:10px 0 6px}.vhead h2{margin:0}
.vobs{display:grid;grid-template-columns:150px minmax(0,1fr);gap:14px;align-items:center;margin:4px 0 14px}.vobs svg{width:150px;height:150px}
@media(max-width:400px){.vobs{grid-template-columns:minmax(0,1fr)}.vobs svg{margin:0 auto}}
.tally{display:grid;gap:4px;font-weight:800}.tally .p{color:light-dark(var(--I-d),var(--I))}.tally .m{color:light-dark(var(--S-d),var(--S))}
.bopt{width:100%;display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:12px;align-items:center;text-align:left;background:var(--tint);border:2px solid transparent;border-radius:14px;padding:8px 12px;min-height:60px;font:inherit;color:inherit;cursor:pointer;margin-bottom:8px}
.bopt:hover:not(:disabled){border-color:var(--line)}.bopt:disabled{opacity:.5;cursor:default}.bopt b{display:block;font-size:17px}.bopt span{color:var(--soft);font-size:14px}.bopt em{font-style:normal;font-weight:800;white-space:nowrap}
.bopt svg{width:52px;height:52px}
.vgoal{background:var(--warm);border-radius:14px;padding:10px 14px;margin:6px 0 10px;font-weight:800}
.vgoal .prog{margin-top:8px}
.stars{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px}.stars span{border-radius:999px;padding:6px 12px;font-weight:800;background:var(--tint);color:var(--soft)}.stars span.on{background:var(--y);color:var(--on)}
.rv{list-style:none;padding:0;margin:12px 0;display:grid;gap:6px}.rv li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;background:var(--tint);border-radius:14px;padding:6px 10px}.rv span{display:block;color:var(--soft);font-size:14px;font-weight:800}
.rvmx{width:100%;max-width:360px;height:auto;display:block;margin:6px auto 0}
.vback{margin-bottom:4px}
</style>`);
$('svg[aria-hidden=true][width="0"]').insertAdjacentHTML('beforeend',`
<symbol id="i-grano" viewBox="0 0 24 24"><path d="M12 22V8" stroke="#a8741a" stroke-width="2" stroke-linecap="round"/><g fill="#f2c94c" stroke="#a8741a" stroke-width="1.2"><ellipse cx="12" cy="5" rx="2.4" ry="3.6"/><ellipse cx="8.6" cy="10" rx="2.2" ry="3.4" transform="rotate(-30 8.6 10)"/><ellipse cx="15.4" cy="10" rx="2.2" ry="3.4" transform="rotate(30 15.4 10)"/><ellipse cx="8.6" cy="15" rx="2.2" ry="3.4" transform="rotate(-30 8.6 15)"/><ellipse cx="15.4" cy="15" rx="2.2" ry="3.4" transform="rotate(30 15.4 15)"/></g></symbol>
<symbol id="i-legna" viewBox="0 0 24 24"><rect x="2" y="7" width="18" height="10" rx="5" fill="#b0773f" stroke="#6b4420" stroke-width="1.5"/><ellipse cx="18" cy="12" rx="4" ry="5" fill="#e8c08a" stroke="#6b4420" stroke-width="1.5"/><ellipse cx="18" cy="12" rx="1.6" ry="2.2" fill="none" stroke="#a0703c" stroke-width="1.2"/></symbol>
<symbol id="i-joy" viewBox="0 0 24 24"><path d="M12 21C5 16 2 12.5 2 8.5 2 5.4 4.4 3 7.4 3c1.9 0 3.6 1 4.6 2.6C13 4 14.7 3 16.6 3 19.6 3 22 5.4 22 8.5c0 4-3 7.5-10 12.5z" fill="#ff5a6e" stroke="#c23447" stroke-width="1.5"/></symbol>`);

/* sezione */
sec.innerHTML=`<div class="wrap"><h1>${L.h1}</h1><p class="lead">${L.lead}</p><div class="vg">
<div class="panel vmap"><div class="hud" id="vhud"></div><svg class="map" id="vmap" viewBox="0 0 480 320" role="img" aria-label="${L.h1}"></svg><p class="cap">${L.hint}</p></div>
<div class="panel" id="vside" aria-live="polite"></div></div></div>`;
const map=$('#vmap'),side=$('#vside'),hud=$('#vhud');

let ac;
const TN={I:[520,1040,'triangle'],H:[600,300,'sine'],B:[300,700,'square'],S:[700,90,'sine'],ok:[660,990,'triangle'],build:[440,880,'triangle'],no:[240,140,'sawtooth']};
function beep(k){if($('#snd')?.getAttribute('aria-pressed')==='false')return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const[a,b,w]=TN[k],t=ac.currentTime,o=ac.createOscillator(),gn=ac.createGain();o.type=w;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+.22);gn.gain.setValueAtTime(.06,t);gn.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(gn).connect(ac.destination);o.start(t);o.stop(t+.32)}catch(e){}}

/* disegni: abitanti in coordinate 0..100, edifici in una casella da 40 */
const HATS=['',`<path d="M28 34Q50 12 72 34Z" fill="#3a3f6b"/><rect x="60" y="30" width="22" height="6" rx="3" fill="#3a3f6b"/>`,`<g transform="translate(66 30)"><circle r="6" fill="#fff"/><g fill="#ff8fc8"><circle cx="0" cy="-8" r="5"/><circle cx="8" cy="0" r="5"/><circle cx="0" cy="8" r="5"/><circle cx="-8" cy="0" r="5"/></g><circle r="4" fill="#ffd23f"/></g>`,`<ellipse cx="50" cy="32" rx="34" ry="7" fill="#e8c56a"/><path d="M34 31Q50 10 66 31Z" fill="#e8c56a"/><rect x="34" y="26" width="32" height="5" fill="#c0392b"/>`,`<path d="M50 30l-14-8v16zM50 30l14-8v16z" fill="#4fd1c5" stroke="#1d6f68" stroke-width="2"/><circle cx="50" cy="30" r="4" fill="#1d6f68"/>`];
const face=v=>`<use href="#body" width="100" height="100" color="${v.col}"/>${HATS[v.hat]}<circle cx="39" cy="58" r="8" fill="#fff"/><circle cx="61" cy="58" r="8" fill="#fff"/><circle cx="40" cy="59" r="3.8" fill="#1d1b3a"/><circle cx="62" cy="59" r="3.8" fill="#1d1b3a"/><path d="M42 73Q50 79 58 73" stroke="#1d1b3a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
const ava=(v,s=42)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true">${face(v)}</svg>`;
const masc=(k,s=42)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><use href="#m-${k}"/></svg>`;
function art(t,x,y){switch(t){
  case'granaio':return`<rect x="${x+3}" y="${y+13}" width="34" height="25" rx="3" fill="#c8453f"/><path d="M${x} ${y+15}L${x+20} ${y+1}L${x+40} ${y+15}Z" fill="#8f2d2a"/><rect x="${x+14}" y="${y+23}" width="12" height="15" fill="#fbe7c6"/><path d="M${x+14} ${y+23}l12 15M${x+26} ${y+23}l-12 15" stroke="#c8453f" stroke-width="2"/>`;
  case'casa':return`<rect x="${x+7}" y="${y+17}" width="26" height="20" rx="2" fill="#fbe7c6" stroke="#b08a5a" stroke-width="1.5"/><path d="M${x+3} ${y+19}L${x+20} ${y+4}L${x+37} ${y+19}Z" fill="#7a4b8f"/><rect x="${x+17}" y="${y+26}" width="7" height="11" rx="1.5" fill="#8a5a2b"/><rect x="${x+10}" y="${y+22}" width="5" height="5" fill="#8fd3ff"/>`;
  case'campo':return`<rect x="${x+3}" y="${y+4}" width="34" height="32" rx="4" fill="#a86f3c"/><g stroke="#f2c94c" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 4">${[11,18,25,32].map(yy=>`<path d="M${x+8} ${y+yy}h24"/>`).join('')}</g>`;
  case'pozzo':return`<path d="M${x+11} ${y+21}V${y+9}M${x+29} ${y+21}V${y+9}" stroke="#6b4420" stroke-width="2.5"/><path d="M${x+6} ${y+11}L${x+20} ${y+2}L${x+34} ${y+11}Z" fill="#b5523b"/><ellipse cx="${x+20}" cy="${y+28}" rx="13" ry="9" fill="#9aa2b8" stroke="#6f7790" stroke-width="2"/><ellipse cx="${x+20}" cy="${y+26}" rx="8" ry="4.5" fill="#3a8fd9"/>`;
  case'mulino':return`<path d="M${x+12} ${y+39}L${x+15} ${y+12}H${x+25}L${x+28} ${y+39}Z" fill="#e6c48a" stroke="#a0703c" stroke-width="1.5"/><rect x="${x+17}" y="${y+29}" width="6" height="10" fill="#8a5a2b"/><g class="blades" style="transform-origin:${x+20}px ${y+13}px"><g fill="#fff" stroke="#7d829e" stroke-width="1.2">${[0,90,180,270].map(r=>`<rect x="${x+18.5}" y="${y-5}" width="5" height="17" rx="1" transform="rotate(${r} ${x+20} ${y+13})"/>`).join('')}</g><circle cx="${x+20}" cy="${y+13}" r="2.5" fill="#7d829e"/></g>`;
}}
function bArt(b){const x=b.c*T,y=b.r*T;
  if(b.st==='done')return art(b.t,x,y);
  return`<g opacity=".35">${art(b.t,x,y)}</g><rect x="${x+4}" y="${y+4}" width="32" height="30" rx="3" fill="none" stroke="#6b4420" stroke-width="2" stroke-dasharray="4 3"/><path d="M${x+8} ${y+32}L${x+32} ${y+8}M${x+8} ${y+8}L${x+32} ${y+32}" stroke="#8a5a2b" stroke-width="2"/><rect x="${x+4}" y="${y+35}" width="32" height="4" rx="2" fill="#00000040"/><rect x="${x+4}" y="${y+35}" width="${Math.max(1,32*b.prog/b.work)}" height="4" rx="2" fill="#ffd23f"/>`;}

/* stato */
let g,raf=0,last=0;
const occ=(c,r)=>g.blds.find(b=>b.c===c&&b.r===r);
const free=(c,r)=>c>=2&&c<COLS&&r>=0&&r<=6&&!occ(c,r);
const beds=()=>g.blds.filter(b=>b.t==='casa'&&b.st==='done').length*2;
const ctr=b=>[b.c*T+20,b.r*T+20];
function addB(t,c,r,done){const b={id:++g.nid,t,c,r,st:done?'done':'build',prog:0,work:WORK[t]||1};g.blds.push(b);return b}
function addV(type,x,y){
  const v={id:++g.nid,name:g.names.pop()||'Ugo',type,col:COLS_V[Math.random()*COLS_V.length|0],hat:Math.random()*HATS.length|0,x,y,job:'riposo',cd:Math.random()*TICK,obs:[],self:0,vill:0,tag:null,fx:20+Math.random()*44,fy:40+Math.random()*220};
  g.vs.push(v);return v}
function newGame(){
  g={day:1,tod:0,speed:0,grano:12,legna:8,joy:6,blds:[],vs:[],gone:[],log:[],tips:new Set(),tip:null,sel:null,tile:null,view:'intro',over:null,nid:0,names:shuffle([...NAMES]),ate:false,confirm:null};
  addB('granaio',6,3,true);addB('casa',4,2,true);addB('casa',8,2,true);addB('campo',5,5,true);
  shuffle(['I','S',pick(),pick()]).forEach((t,i)=>addV(t,180+i*30,150));
  drawAll();renderSide();
}
const say=s=>{g.log.unshift(s);g.log.length=Math.min(g.log.length,6)};
function tip(k){if(g.tips.has(k))return;g.tips.add(k);g.tip=L.tips[k]}
const jobB=v=>v.job[0]==='b'&&v.job!=='bosco'?g.blds.find(b=>'b'+b.id===v.job):null;
function jobName(v){const b=jobB(v);if(!b)return L.jobs[v.job]||L.jobs.riposo;return b.st==='build'?`${L.site}: ${L.bn[b.t]}`:L.bn[b.t]}
const workers=b=>g.vs.filter(v=>v.job==='b'+b.id);
const slots=b=>b.st==='build'?3:b.t==='campo'?2:0;
function homeOf(v){const hs=g.blds.filter(b=>b.t==='casa'&&b.st==='done'),i=g.vs.indexOf(v),h=hs[Math.floor(i/2)%hs.length]||g.blds[0];return[...ctr(h),i%2]}
function target(v){
  const night=g.tod>=NIGHT;
  if(night||v.job==='riposo'){const[x,y,k]=homeOf(v);return[x+(k?11:-11),y+(night?8:22)]}
  if(v.job==='bosco')return[v.fx,v.fy];
  const b=jobB(v);if(!b)return[v.x,v.y];
  const k=workers(b).indexOf(v),[x,y]=ctr(b);return[x+[-11,11,0][k%3],y+[10,10,-4][k%3]];
}

/* lavoro: ogni TICK secondi chi è al suo posto fa un'azione, che finisce in un quadrante */
function work(v){
  const b=jobB(v),rest=v.job==='riposo';
  const k=rest?'riposo':v.job==='bosco'?'bosco':b.st==='build'?'build':'campo';
  if(rest&&(v.type==='I'||v.type==='H'))return;
  if(rest&&Math.random()<.6)return;
  const act=!rest&&Math.random()<.2?shuffle(TY.filter(t=>t!==v.type))[0]:v.type;// a volte tutti agiscono fuori dal proprio tipo
  let[s,vl]=EFF[act];if(rest)[s,vl]=act==='B'?[1,-1]:[-1,-1];
  if(k==='build')b.prog=Math.max(0,b.prog+vl);
  else{const r=k==='bosco'?'legna':'grano';g[r]=Math.max(0,g[r]+vl)}
  v.self+=s;v.vill+=vl;v.obs.push(act);
  say(L.act[k][act](v.name));float(v,s,vl);beep(act);
  if(act==='B')tip('B');if(act==='S'){tip('S');if(rest)tip('L5');else if(v.tag==='S')tip('L4')}
  if(b&&b.st==='build'){drawB();if(b.prog>=b.work)finish(b)}
  renderSide(true);
}
function finish(b){
  b.st='done';workers(b).forEach(v=>v.job='riposo');say(L.done(L.bn[b.t]));beep('build');drawB();
  if(b.t==='mulino')end('win');
}
function float(v,s,vl){
  const sg=n=>(n>0?'+':'−')+Math.abs(n),c=n=>n>0?'#0d6b3a':'#b3172e',x=Math.min(440,Math.max(40,v.x)),y=Math.max(32,v.y-36);
  const el=document.createElementNS('http://www.w3.org/2000/svg','g');
  el.innerHTML=`<text class="fl" x="${x}" y="${y-12}" text-anchor="middle" fill="${c(s)}">${L.self} ${sg(s)}</text><text class="fl" x="${x}" y="${y}" text-anchor="middle" fill="${c(vl)}">${L.all} ${sg(vl)}</text>`;
  $('#vfx').append(el);setTimeout(()=>el.remove(),2000);
}
function dusk(){// sera: si mangia
  const n=g.vs.length,eat=Math.min(n*EAT,g.grano),miss=Math.ceil((n*EAT-eat)/EAT);g.grano-=eat;
  if(miss)g.joy-=miss;say(L.eat(n,miss));if(miss)beep('no');
  if(g.joy<=0)end('joy');
}
function dawn(){
  g.day++;g.tod=0;g.ate=false;
  if(g.day>LAST){end('time');return}
  say(L.morning(g.day));
  g.joy=Math.min(10,g.joy+g.blds.filter(b=>b.t==='pozzo'&&b.st==='done').length);
  if(g.joy<=2&&g.vs.length>1){const v=g.vs[Math.random()*g.vs.length|0];leave(v,'left');say(L.leave(v.name))}
  if(beds()>g.vs.length&&g.joy>=4){const v=addV(pick(),470,150);say(L.arrive(v.name));tip('L2');drawPeople()}
  if(g.day===3)tip('L1');
  renderSide();
}
function leave(v,why){g.vs.splice(g.vs.indexOf(v),1);v.why=why;g.gone.push(v);if(g.sel===v.id)g.sel=null;drawPeople()}
function end(why){if(g.over)return;g.over=why;g.speed=0;g.view='end';beep(why==='win'?'ok':'no');renderSide()}

/* disegno della mappa */
function drawAll(){
  let h='';
  for(let r=0;r<8;r++)for(let c=0;c<COLS;c++)h+=`<rect x="${c*T}" y="${r*T}" width="41" height="41" fill="${(r+c)%2?'#86c86f':'#7cc066'}"/>`;
  h+=`<rect y="286" width="480" height="34" fill="#4aa8e0"/><path d="M10 300q10-6 20 0t20 0M150 308q10-6 20 0t20 0M330 298q10-6 20 0t20 0M420 310q10-6 20 0t20 0" stroke="#d9f0ff" stroke-width="2" fill="none"/><rect x="246" y="282" width="28" height="38" fill="#b0773f"/><path d="M246 290h28M246 298h28M246 306h28M246 314h28" stroke="#6b4420" stroke-width="1.5"/>`;
  for(let r=0;r<7;r++)for(let c=0;c<2;c++){const x=c*T+20+(r%2?-4:4),y=r*T+22;h+=`<rect x="${x-2}" y="${y+6}" width="4" height="10" fill="#6b4420"/><circle cx="${x}" cy="${y}" r="13" fill="#2f8f4e"/><circle cx="${x-4}" cy="${y-4}" r="5" fill="#45a862"/>`}
  map.innerHTML=`<g>${h}</g><g id="vbld"></g><rect id="vtsel" class="tsel" width="38" height="38" rx="4" style="display:none"/><g id="vppl"></g><g id="vfx" pointer-events="none"></g><rect id="vnight" width="480" height="320" fill="#0b0d3a" opacity="0" pointer-events="none"/>`;
  drawB();drawPeople();
}
function drawB(){$('#vbld').innerHTML=g.blds.map(b=>`<g data-b="${b.id}"><rect x="${b.c*T}" y="${b.r*T}" width="40" height="40" fill="transparent"/>${bArt(b)}</g>`).join('')}
function drawPeople(){
  $('#vppl').innerHTML=g.vs.map(v=>`<g class="vil" data-v="${v.id}" role="button" tabindex="-1" aria-label="${v.name}"><ellipse class="ring" rx="15" ry="6" cy="1"/><g class="bob"><g transform="translate(-17,-31) scale(.34)">${face(v)}</g></g><circle r="19" cy="-12" fill="transparent"/></g>`).join('');
  for(const v of g.vs)v.el=$(`[data-v="${v.id}"]`,map);
}
function hudHTML(){
  const n=g.tod>=NIGHT,r=(i,k,val)=>`<span class="res" title="${L[k]}">${`<svg aria-hidden="true"><use href="#i-${i}"/></svg>`}<span class="sr">${L[k]}</span> <b>${val}</b></span>`;
  return`<span class="dname">${L.day} ${Math.min(g.day,LAST)} ${L.of} ${LAST}</span>${r('grano','grano',g.grano)}${r('legna','legna',g.legna)}${r('joy','joy',g.joy+'/10')}
<span class="spd"><button class="pill" data-sp="0" aria-pressed="${g.speed===0}">${L.pause}</button><button class="pill" data-sp="1" aria-pressed="${g.speed===1}">${L.play}</button><button class="pill" data-sp="2" aria-pressed="${g.speed===2}">${L.fast}</button></span>
<span class="dayb${n?' night':''}"><i style="width:${(n?(g.tod-NIGHT)/(DAY-NIGHT):g.tod/NIGHT)*100}%"></i></span>`;
}
let hudKey='';
function drawHud(){const k=[g.day,g.grano,g.legna,g.joy,g.speed,g.tod>=NIGHT,Math.round(g.tod*2)].join();if(k===hudKey)return;hudKey=k;
  const f=document.activeElement?.dataset?.sp;hud.innerHTML=hudHTML();if(f!=null&&hud.contains(document.activeElement)===false)$(`[data-sp="${f}"]`,hud)?.focus({preventScroll:true});
  hud.querySelectorAll('.sr').forEach(s=>s.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)')}

/* ciclo */
function frame(t){
  raf=0;if(sec.hidden||!g)return;
  const dt=Math.min(.1,(t-(last||t))/1000)*g.speed;last=t;
  if(dt>0&&!g.over){
    const was=g.tod;g.tod+=dt;
    if(was<NIGHT&&g.tod>=NIGHT){dusk();renderSide(true)}
    if(g.tod>=DAY)dawn();
    for(const v of g.vs){
      const[tx,ty]=target(v),dx=tx-v.x,dy=ty-v.y,d=Math.hypot(dx,dy),st=WALK*dt;
      if(d>st){v.x+=dx/d*st;v.y+=dy/d*st;v.at=false}else{v.x=tx;v.y=ty;v.at=true}
      if(v.at&&g.tod<NIGHT&&!g.over){v.cd-=dt;if(v.cd<=0){v.cd=TICK*(.8+Math.random()*.4);work(v)}}
    }
  }
  for(const v of g.vs)if(v.el){v.el.setAttribute('transform',`translate(${v.x.toFixed(1)},${v.y.toFixed(1)})`);v.el.classList.toggle('sel',g.sel===v.id);v.el.classList.toggle('wk',!!v.at&&v.job!=='riposo'&&g.tod<NIGHT&&g.speed>0)}
  const nt=$('#vnight');if(nt)nt.setAttribute('opacity',g.tod>=NIGHT?Math.min(.45,(g.tod-NIGHT)*.25):Math.max(0,.45-g.tod*.25));
  const ts=$('#vtsel');if(ts){const s=g.view==='build'&&g.tile;ts.style.display=s?'':'none';if(s){ts.setAttribute('x',g.tile[0]*T+1);ts.setAttribute('y',g.tile[1]*T+1)}}
  drawHud();
  raf=requestAnimationFrame(frame);
}
const run=()=>{if(!raf&&!sec.hidden){last=0;raf=requestAnimationFrame(frame)}};

/* pannello laterale */
function mini(v){
  const P={I:[112,38],H:[38,38],B:[112,112],S:[38,112]};
  let h=`<rect width="75" height="75" fill="var(--H)"/><rect x="75" width="75" height="75" fill="var(--I)"/><rect y="75" width="75" height="75" fill="var(--S)"/><rect x="75" y="75" width="75" height="75" fill="var(--B)"/><path d="M75 6V144M6 75H144" stroke="#fff" stroke-width="3"/>`;
  v.obs.forEach((q,i)=>{const a=i*2.4,r=6+(i%5)*4.5;h+=`<circle cx="${P[q][0]+Math.cos(a)*r}" cy="${P[q][1]+Math.sin(a)*r}" r="5" fill="#fff" stroke="#1d1b3a" stroke-width="2"/>`});
  return`<svg viewBox="0 0 150 150" role="img" aria-label="${L.seen(v.obs.length)}"><clipPath id="mc"><rect width="150" height="150" rx="14"/></clipPath><g clip-path="url(#mc)">${h}</g></svg>`;
}
function goalBox(){
  const m=g.blds.find(b=>b.t==='mulino');
  if(!m)return`<div class="vgoal">${L.goal}<br><span style="font-weight:600">${L.goalNo}</span></div>`;
  return`<div class="vgoal">${L.goalOn}: ${m.prog}/${m.work}<div class="prog"><i style="width:${m.prog/m.work*100}%"></i></div></div>`;
}
function sideHTML(){
  if(g.view==='intro')return`<p class="meta">${L.introK}</p><h2>${L.introH}</h2><p>${L.intro}</p><ol>${L.steps.map(s=>`<li>${s}</li>`).join('')}</ol><p class="note">${L.introNote}</p><div class="cta"><button class="btn" data-k="start">${L.start}</button></div>`;
  if(g.view==='end')return endHTML();
  const back=`<button class="say vback" data-k="back">← ${L.back}</button>`;
  if(g.view==='v'){
    const v=g.vs.find(v=>v.id===g.sel);if(!v){g.view='list';return sideHTML()}
    const opts=[['bosco',L.jobs.bosco],...g.blds.filter(b=>slots(b)).map((b,i)=>['b'+b.id,`${b.st==='build'?L.site+': ':''}${L.bn[b.t]} (${workers(b).length}/${slots(b)})`,workers(b).length>=slots(b)&&v.job!=='b'+b.id]),['riposo',L.jobs.riposo]];
    const sp=v.obs.length?`<div class="tally"><span>${L.forSelf}: <span class="${v.self>=0?'p':'m'}">${v.self>0?'+':''}${v.self}</span></span><span>${L.forAll}: <span class="${v.vill>=0?'p':'m'}">${v.vill>0?'+':''}${v.vill}</span></span></div>`:`<p>${L.seenNone}</p>`;
    return`${back}<div class="vhead">${ava(v,72)}<div><h2>${v.name}</h2><p class="meta">${jobName(v)}</p></div></div>
<p class="kick">${L.job}</p><div class="vjobs">${opts.map(([k,t,dis])=>`<button class="pill" data-job="${k}" aria-pressed="${v.job===k}"${dis?' disabled':''}>${t}</button>`).join('')}</div>
<p class="kick">${L.seen(v.obs.length)}</p><div class="vobs" id="vobs">${mini(v)}${sp}</div>
<p class="kick">${L.guess}</p><div class="vtags">${TY.map(k=>`<button class="pill" data-tag="${k}" style="--c:${QC[k]}" aria-pressed="${v.tag===k}">${L.T[k]}</button>`).join('')}</div>
<button class="btn alt" data-k="exile">${g.confirm===v.id?L.exileSure:L.exile}</button>`;
  }
  if(g.view==='build'){
    const[c,r]=g.tile,mill=g.blds.some(b=>b.t==='mulino');
    return`${back}<h2>${L.buildHere}</h2>${['mulino','campo','casa','pozzo'].map(t=>{const dis=t==='mulino'&&mill?L.already:g.legna<COST[t]?L.needWood:'';
      return`<button class="bopt" data-build="${t}"${dis?' disabled':''}><svg viewBox="0 0 40 40" aria-hidden="true">${art(t,0,0)}</svg><span><b>${L.bn[t]}</b><span>${dis||L.bd[t]}</span></span><em>${COST[t]} ${L.wood}</em></button>`}).join('')}`;
  }
  if(g.view==='b'){
    const b=g.blds.find(b=>b.id===g.selB);if(!b){g.view='list';return sideHTML()}
    const ws=b.t==='casa'?g.vs.filter(v=>homeOf(v)[0]===ctr(b)[0]&&homeOf(v)[1]===ctr(b)[1]):workers(b);
    return`${back}<div class="vhead"><svg width="72" height="72" viewBox="0 0 40 40" aria-hidden="true">${art(b.t,0,0)}</svg><div><h2>${b.st==='build'?L.site+': ':''}${L.bn[b.t]}</h2><p class="meta">${L.bd[b.t]}</p></div></div>
${b.t==='granaio'?`<p>${L.stock(g.grano,g.legna)}</p>`:''}${b.st==='build'?`<p class="kick">${L.progress}: ${b.prog}/${b.work}</p><div class="prog"><i style="width:${b.prog/b.work*100}%"></i></div>`:''}
${b.t!=='granaio'&&b.t!=='pozzo'&&!(b.t==='mulino'&&b.st==='done')?`<p class="kick" style="margin-top:14px">${b.t==='casa'&&b.st==='done'?L.lives:L.workers}</p>${ws.length?`<ul class="vlist">${ws.map(row).join('')}</ul>`:`<p>${L.nobody}</p>`}`:''}`;
  }
  return`${goalBox()}${g.tip?`<div class="law" style="margin:0 0 12px">${g.tip}</div>`:''}
<div class="row"><h3 style="margin:0">${L.people} ${g.vs.length}/${beds()}</h3><button class="pill" data-k="newb">${L.buildBtn}</button></div>
<ul class="vlist">${g.vs.map(row).join('')}</ul>
<h3>${L.diary}</h3><ul class="vlog">${g.log.map(s=>`<li>${s}</li>`).join('')}</ul>`;
}
const row=v=>`<li><button class="vrow" data-sel="${v.id}">${ava(v)}<span><b>${v.name}</b><span>${jobName(v)}</span></span>${v.tag?`<span class="chip" style="background:${QC[v.tag]}">${L.T[v.tag]}</span>`:''}</button></li>`;
function endHTML(){
  const all=[...g.vs,...g.gone],tagged=all.filter(v=>v.tag),right=tagged.filter(v=>v.tag===v.type).length;
  const st=[g.over==='win',g.joy>=5&&g.over!=='joy',right>=Math.ceil(all.length/2)];
  const ms=Math.max(3,...all.map(v=>Math.abs(v.self))),mv=Math.max(3,...all.map(v=>Math.abs(v.vill))),put=[];
  let dots='';all.filter(v=>v.obs.length).forEach(v=>{let x=200+v.self/ms*160,y=200-v.vill/mv*160;
    for(let k=0;k<8&&put.some(([px,py])=>Math.hypot(px-x,py-y)<36);k++){x+=(k%2?-1:1)*30;y+=k%2?0:14}// niente abitanti uno sopra l'altro
    x=Math.min(372,Math.max(28,x));y=Math.min(368,Math.max(36,y));put.push([x,y]);dots+=`<g transform="translate(${x.toFixed(0)},${y.toFixed(0)})"><g transform="translate(-16,-26) scale(.32)">${face(v)}</g><text y="20" text-anchor="middle" class="dn">${v.name}</text></g>`});
  const mx=`<svg class="rvmx" viewBox="0 0 400 400" role="img" aria-label="${L.reveal}"><clipPath id="rvc"><rect width="400" height="400" rx="24"/></clipPath><g clip-path="url(#rvc)"><rect width="200" height="200" fill="var(--H)"/><rect x="200" width="200" height="200" fill="var(--I)"/><rect y="200" width="200" height="200" fill="var(--S)"/><rect x="200" y="200" width="200" height="200" fill="var(--B)"/></g><path d="M200 14V386M14 200H386" stroke="#fff" stroke-width="4"/><text x="384" y="190" text-anchor="end" class="ax">${L.axS} →</text><text x="210" y="24" class="ax">↑ ${L.axA}</text>${dots}</svg>`;
  return`<p class="meta">${L.day} ${Math.min(g.day,LAST)} ${L.of} ${LAST}</p><h2>${g.over==='win'?L.endWin:g.over==='joy'?L.endJoy:L.endTime}</h2>
<div class="stars">${L.stars.map((s,i)=>`<span class="${st[i]?'on':''}">${st[i]?'★':'☆'} ${s}</span>`).join('')}</div>
<h3>${L.reveal}</h3>${mx}<p class="cap">${L.revealCap}</p>
<ul class="rv">${all.map(v=>`<li>${masc(v.type,44)}<div><b>${v.name}</b> ${L.was} <b>${L.T[v.type]}</b> (${L.M[v.type]})<span>${v.tag?`${L.guessed}: ${L.T[v.tag]} ${v.tag===v.type?'✓':'✗'}`:L.noGuess}${v.why?` · ${L[v.why]}`:''}</span></div></li>`).join('')}</ul>
<div class="cta"><button class="btn" data-k="again">${L.again}</button><a class="btn alt" href="#${EN?'laws':'leggi'}">${L.laws}</a></div>`;
}
function renderSide(soft){
  if(soft&&g.view==='v'){const o=$('#vobs');const v=g.vs.find(v=>v.id===g.sel);if(o&&v){o.innerHTML=mini(v)+(v.obs.length?`<div class="tally"><span>${L.forSelf}: <span class="${v.self>=0?'p':'m'}">${v.self>0?'+':''}${v.self}</span></span><span>${L.forAll}: <span class="${v.vill>=0?'p':'m'}">${v.vill>0?'+':''}${v.vill}</span></span></div>`:`<p>${L.seenNone}</p>`);o.previousElementSibling.textContent=L.seen(v.obs.length)}return}
  if(soft&&(g.view==='build'))return;
  const a=document.activeElement,key=side.contains(a)?['k','sel','job','tag','build'].map(d=>a.dataset[d]!=null?`[data-${d}="${a.dataset[d]}"]`:'').join(''):'';
  side.innerHTML=sideHTML();
  if(key)$(key,side)?.focus({preventScroll:true});
}
function open(view){g.view=view;g.confirm=null;renderSide();const f=side.querySelector('button');if(f&&matchMedia('(max-width:900px)').matches)side.scrollIntoView({behavior:'smooth',block:'start'});}

side.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!g)return;const d=b.dataset;
  if(d.k==='start'){g.speed=1;g.view='list';say(L.morning(1));renderSide();run();return}
  if(d.k==='again'){newGame();return}
  if(d.k==='back'){open('list');g.sel=null;g.tile=null;return}
  if(d.k==='newb'){let best=null,bd=1e9;for(let r=0;r<7;r++)for(let c=2;c<COLS;c++)if(free(c,r)){const dd=Math.hypot(c-6,r-3);if(dd<bd){bd=dd;best=[c,r]}}if(best){g.tile=best;open('build')}return}
  if(d.sel){g.sel=+d.sel;open('v');return}
  const v=g.vs.find(v=>v.id===g.sel);
  if(d.job&&v){v.job=d.job;if(d.job==='bosco'){v.fx=20+Math.random()*44;v.fy=20+Math.random()*240}beep('ok');renderSide();return}
  if(d.tag&&v){v.tag=v.tag===d.tag?null:d.tag;renderSide();return}
  if(d.k==='exile'&&v){if(g.confirm!==v.id){g.confirm=v.id;renderSide();return}
    const good=v.type==='I'||v.type==='H';g.joy=Math.max(0,Math.min(10,g.joy+(good?-2:1)));say(L.exiled(v.name,good));beep(good?'no':'ok');leave(v,'gone');g.confirm=null;open('list');if(g.joy<=0)end('joy');return}
  if(d.build){const[c,r]=g.tile;if(!free(c,r)||g.legna<COST[d.build])return;g.legna-=COST[d.build];addB(d.build,c,r,false);say(L.placed(L.bn[d.build]));beep('build');drawB();g.tile=null;open('list')}
});
hud.addEventListener('click',e=>{const b=e.target.closest('[data-sp]');if(!b||!g||g.over||g.view==='intro')return;g.speed=+b.dataset.sp;hudKey='';run()});
map.addEventListener('click',e=>{
  if(!g||g.over||g.view==='intro')return;
  const vEl=e.target.closest('[data-v]');if(vEl){g.sel=+vEl.dataset.v;open('v');return}
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse()),c=Math.floor(p.x/T),r=Math.floor(p.y/T);
  const b=occ(c,r);if(b){g.selB=b.id;open('b');return}
  if(free(c,r)){g.tile=[c,r];open('build')}
});
function onRoute(){if(!sec.hidden){if(!g)newGame();run()}}
addEventListener('hashchange',onRoute);onRoute();
})();
