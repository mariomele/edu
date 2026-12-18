/* Il Villaggio: sette giornate per capire la matrice di Cipolla giocando (it + en, scelta da <html lang>).
   Si trascinano gli abitanti al lavoro, si fermano i guai al volo, si fanno le due domande su ognuno.
   Banditi e stupidi si comportano come dice Cipolla: il bandito ha un piano (basta una guardia), lo stupido no (la guardia non serve). */
(()=>{
const EN=document.documentElement.lang==='en',_=(it,en)=>EN?en:it;
const sec=document.getElementById(_('v-villaggio','v-village'));if(!sec)return;
const $=(s,r=document)=>r.querySelector(s),rnd=a=>a[Math.random()*a.length|0];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const quo=t=>_(`«${t}»`,`"${t}"`),turn=(a,v)=>a[v.n=(v.n??Math.random()*a.length|0)+1,v.n%a.length];
const NS='http://www.w3.org/2000/svg',SAVE='cipolla-villaggio';

/* ---------- testi ---------- */
const TN={I:_('Intelligente','Intelligent'),H:_('Sprovveduto','Helpless'),B:_('Bandito','Bandit'),S:_('Stupido','Stupid')};
const MN={I:'Lumo',H:_('Pecorino','Woolly'),B:_('Mascherino','Masky'),S:_('Pasticcio','Muddle')};
const PN={campo:_('Campo','Field'),bosco:_('Bosco','Forest'),piazza:_('Piazza','Square'),torre:_('Torre','Tower'),nuvole:_('Collina delle Nuvole','Cloud Hill'),cucina:_('Cucina','Kitchen')};
const SIGN={I:[1,1],H:[-1,1],B:[1,-1],S:[-1,-1]};
const GOOD={
  campo:[n=>_(`${n} miete il grano: un po' per sé, il resto per tutti.`,`${n} harvests the wheat: a bit for self, the rest for everyone.`),n=>_(`${n} miete cantando. Il granaio si riempie, la pancia pure.`,`${n} harvests and sings. The barn fills up, and so does the belly.`)],
  bosco:[n=>_(`${n} porta legna per tutti e un ceppo per il suo camino.`,`${n} brings wood for everyone and a log for the fireplace at home.`),n=>_(`${n} spacca la legna. Stasera staranno tutti al caldo.`,`${n} chops wood. Everyone will be warm tonight.`)],
  cucina:[n=>_(`${n} aggiunge due fette alla torta e si lecca il cucchiaio.`,`${n} adds two slices to the cake and licks the spoon.`)]};
const KIND={
  campo:[n=>_(`${n} porta tre sacchi agli altri e resta a pancia vuota.`,`${n} carries three sacks for the others and goes hungry.`),n=>_(`${n} lavora anche per gli altri e regala pure la merenda.`,`${n} does the others' work too, and even gives the snack away.`)],
  bosco:[n=>_(`${n} porta tutti i tronchi da solo, così gli altri riposano. Ahi, la schiena.`,`${n} carries every single log so the others can rest. Ouch, what a back.`),n=>_(`${n} dà tutta la legna ai vicini di casa e dorme con tre cappotti.`,`${n} gives all the wood to the folks next door and sleeps in three coats.`)],
  cucina:[n=>_(`${n} fa tre fette per gli altri e nemmeno una per sé.`,`${n} makes three slices for the others and none for self.`),n=>_(`${n} sforna per tutti e cena con le briciole.`,`${n} bakes for everyone and has crumbs for dinner.`)]};
const PLOT=_(['Nessuno guarda…','Solo un sacchetto. O tre.','È per un amico. L\'amico sono io.','Questo lo prendo in prestito. Per sempre.'],['Nobody\'s looking…','Just one little bag. Or three.','It\'s for a friend. The friend is me.','I\'ll just borrow this. Forever.']);
const IDEA={// [idea, com'è finita]
  campo:_([['Innaffio il grano col sapone!','Grano a bolle: pulitissimo, ma non lo mangia nessuno.'],['Semino le scarpe, così crescono stivali!','Niente stivali. Grano schiacciato e piedi gelati.'],['Insegno alle galline a mietere!','Le galline hanno mangiato tutto, anche la sua merenda.'],['Inseguo quella farfalla!','Mezzo campo calpestato, e la farfalla ride.']],
    [['I\'ll water the wheat with soap!','Bubbly wheat: very clean, but nobody can eat it.'],['I\'ll plant my shoes and grow boots!','No boots. Squashed wheat and frozen feet.'],['I\'ll teach the hens to harvest!','The hens ate the lot, snack included.'],['I\'ll chase that butterfly!','Half the field is flat, and the butterfly is laughing.']]),
  bosco:_([['Taglio il ramo su cui sto in piedi!','Crac. Legna nel fiume e un bernoccolo enorme.'],['Faccio rotolare i tronchi, fanno prima!','Hanno fatto prima, sì: ad arrivare nel fiume.'],['Accendo un fuoco per scaldare la legna!','Ora la legna è caldissima. È cenere.']],
    [['I\'ll saw the branch I\'m standing on!','Crack. Wood in the river and one enormous bump.'],['I\'ll roll the logs down, it\'s quicker!','It was quicker: they\'re already in the river.'],['I\'ll light a fire to warm up the wood!','The wood is very warm now. It\'s ash.']]),
  cucina:_([['Metto la torta al sole, così dora!','L\'hanno trovata prima le formiche.'],['Provo se la torta galleggia!','Non galleggia.'],['Mi siedo sulla torta per tenerla ferma!','Fermissima. E piattissima.']],
    [['I\'ll put the cake in the sun to brown it!','The ants found it first.'],['Let\'s see if the cake floats!','It doesn\'t.'],['I\'ll sit on the cake to keep it still!','Very still. And very flat.']]),
  piazza:_([['Apro il granaio, così il grano prende aria!','Il grano ha preso il volo.'],['Mi tuffo nel granaio!','Grano dappertutto e un dente che balla.'],['Faccio il solletico alla mucca!','Alla mucca non è piaciuto. Al granaio nemmeno.']],
    [['I\'ll open the barn to air the wheat!','The wheat has flown away.'],['I\'ll dive into the barn!','Wheat everywhere and one wobbly tooth.'],['I\'ll tickle the cow!','The cow didn\'t like it. Neither did the barn.']]),
  torre:_([['Suono l\'allarme, così siamo tutti svegli!','Tutti di corsa sul grano. Non c\'era nessuno.']],[['I\'ll ring the alarm so we\'re all awake!','Everyone ran, right over the wheat. There was nobody there.']])};
const CLOUDS=_(['Quella sembra un tostapane.','Quella sembra me!','Centododici. O erano sette?','Quella è una nuvola a forma di nuvola.'],['That one looks like a toaster.','That one looks like me!','A hundred and twelve. Or was it seven?','That\'s a cloud shaped like a cloud.']);
const HELLO=_(['Ciao! Abito qui, adesso.','Buongiorno! Che si fa?','Eccomi! C\'è la merenda?'],['Hi! I live here now.','Good morning! What are we doing?','Here I am! Is there a snack?']);

/* ogni giornata: una sola cosa nuova, un passo alla volta */
const DAYS=[null,
  {t:_('Si comincia','Off we go'),new:['I','I'],steps:[['grano',10],['legna',8],['know']]},
  {t:_('Arriva qualcuno di molto gentile','Someone very kind arrives'),new:['H'],steps:[['grano',22],['know'],['build','casa',18]]},
  {t:_('Chi ha preso il grano?','Who took the wheat?'),new:['B'],steps:[['grano',22],['know'],['build','torre',18],['guard'],['grano',34]]},
  {t:_('«Ho un\'idea!»','"I\'ve got an idea!"'),new:['S'],steps:[['grano',22],['know'],['hill'],['build','mul1',24]]},
  {t:_('Facce nuove','New faces'),new:()=>shuffle(['S',rnd(['H','B'])]),steps:[['know'],['grano',32],['build','mul2',28]]},
  {t:_('Quanti saranno?','How many will there be?'),new:()=>{const s=g.guess+1;return shuffle([...Array(s).fill('S'),...(s<2?['H']:[])])},steps:[['know'],['grano',34],['build','mul3',30]]},
  {t:_('La festa del mulino','The windmill party'),new:[],steps:[['cake',24]]}];
const LAST=7;
const stepText=([k,a,b])=>({
  grano:()=>_('Riempi il granaio: trascina gli abitanti nel campo.','Fill the barn: drag villagers to the field.'),
  legna:()=>_('Serve legna: trascina qualcuno nel bosco.','We need wood: drag someone to the forest.'),
  know:()=>_('Scopri chi è chi: guarda che cosa fanno, poi tocca il «?».','Find out who is who: watch what they do, then tap the "?".'),
  build:()=>g.legna>=b?_('Hai la legna: tocca il cartello!','You have the wood: tap the sign!'):({casa:_('Servono altri letti: raccogli legna per una casa.','We need more beds: gather wood for a house.'),torre:_('Contro i furti ci vuole una torre: raccogli legna.','A tower will stop the thefts: gather wood.'),mul1:_('Cominciamo il mulino: raccogli legna.','Let\'s start the windmill: gather wood.'),mul2:_('Il mulino cresce: raccogli altra legna.','The windmill is growing: gather more wood.'),mul3:_('Mancano solo le pale: raccogli legna.','Only the sails are missing: gather wood.')})[a],
  guard:()=>_('Metti di guardia sulla torre qualcuno di cui ti fidi.','Put someone you trust on guard in the tower.'),
  hill:()=>_('La guardia non basta. Porta chi combina guai sulla Collina delle Nuvole.','A guard isn\'t enough. Take the troublemaker to Cloud Hill.'),
  cake:()=>_('Torta per tutti! Servono grano dal campo e cuochi in cucina.','Cake for all! You need wheat from the field and cooks in the kitchen.')})[k]();

const DIL={// a fine giornata decide il capo: le sue scelte vanno sulla matrice come quelle degli altri
  1:{t:_('I vicini di Borgo Rapa hanno tante rape ma niente legna. Tu hai la legna.','Your neighbours in Turnip Town have lots of turnips but no wood. You have wood.'),c:[
    ['I',_('Facciamo a cambio','Let\'s swap'),_('Loro si scaldano, voi mangiate zuppa di rape. Bis per tutti.','They keep warm, you eat turnip soup. Seconds for everyone.')],
    ['H',_('Gli regalo tutto, noi stiamo al freddo','I give it all away and we freeze'),_('Loro al caldo, voi con i ghiaccioli al naso. Gentile, ma brrr.','They\'re warm, you have icicles on your noses. Kind, but brrr.')],
    ['S',_('Butto la legna nel fiume, così non si litiga','I throw the wood in the river, so no one argues'),_('Adesso hanno freddo in due villaggi. I pesci ringraziano.','Now two villages are cold. The fish say thanks.')]]},
  3:{t:_('La mucca dei vicini è entrata nel tuo campo.','The neighbours\' cow has wandered into your field.'),c:[
    ['B',_('Da oggi si chiama Nostra','From today her name is Ours'),_('Tu hai il latte, loro cercano la mucca. Mascherino ti dà il cinque.','You have the milk, they\'re looking for their cow. Masky gives you a high five.')],
    ['I',_('La riporto a casa','I take her home'),_('Loro riabbracciano la mucca, tu torni con un secchio di latte.','They hug their cow, you come back with a bucket of milk.')],
    ['S',_('La spavento con una tromba','I scare her off with a trumpet'),_('La mucca ha calpestato il tuo campo. Poi il loro. Poi la tromba.','The cow trampled your field. Then theirs. Then the trumpet.')]]},
  4:{t:_('Il ponte tra i due villaggi traballa.','The bridge between the two villages is wobbly.'),c:[
    ['H',_('Lo aggiusto da me, mentre loro guardano','I fix it alone while they watch'),_('Ponte perfetto per tutti. Tu hai le mani piene di cerotti.','A perfect bridge for all. Your hands are covered in plasters.')],
    ['B',_('Lo aggiusto e faccio pagare chi passa','I fix it and charge everyone who crosses'),_('Tu hai le monete, loro fanno il giro lungo. Molto lungo.','You get the coins, they take the long way round. Very long.')],
    ['I',_('Lo aggiustiamo insieme','We fix it together'),_('Metà lavoro a testa, ponte intero per tutti.','Half the work each, a whole bridge for everyone.')]]},
  5:{t:_('Trovi per strada un sacco di semi caduto ai vicini.','You find a sack of seeds the neighbours dropped on the road.'),c:[
    ['S',_('Soffio sui semi per vedere dove vanno','I blow on the seeds to see where they go'),_('Sono andati. Nessuno sa dove. Neanche tu.','They went. Nobody knows where. Not even you.')],
    ['I',_('Li riporto e seminiamo insieme','I bring them back and we plant together'),_('Due campi nuovi, uno di qua e uno di là dal fiume.','Two new fields, one on each side of the river.')],
    ['B',_('Semi? Quali semi?','Seeds? What seeds?'),_('Tu hai un campo in più, loro un campo vuoto.','You have an extra field, they have an empty one.')]]},
  6:{t:_('Domani c\'è la festa del mulino. E i vicini?','Tomorrow is the windmill party. What about the neighbours?'),c:[
    ['H',_('Li invito, e noi restiamo a servire','I invite them, and we just serve'),_('Loro ballano, voi lavate i piatti.','They dance, you do the dishes.')],
    ['B',_('Li invito e faccio pagare la torta','I invite them and charge for the cake'),_('Tu incassi, loro mangiano una fetta e vanno via offesi.','You make money, they eat one slice and leave in a huff.')],
    ['S',_('Li invito per ieri','I invite them for yesterday'),_('Non è venuto nessuno. Tu hai apparecchiato per quaranta.','Nobody came. You laid the table for forty.')],
    ['I',_('Li invito: ognuno porta un piatto','I invite them: everyone brings a dish'),_('Più torta, più musica, più amici. Anche troppe rape.','More cake, more music, more friends. Too many turnips, too.')]]}};

/* ---------- stile e icone ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.vwrap{--vw:min(100%,calc((100svh - 330px)*1.6));max-width:max(340px,var(--vw));margin:0 auto}
.vtop{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 14px;align-items:center;margin-bottom:10px}
.vtop h1{font-size:clamp(22px,3vw,32px);margin:0}
.vstep{grid-column:1/-1;background:var(--panel);border-radius:18px;padding:10px 16px;display:grid;gap:8px;min-height:68px;align-content:center}
.vstep b{font:700 18px/1.2 Fredoka,sans-serif}.vstep .prog{height:14px}.vstep.ok{background:var(--I);color:var(--I-ink)}
.vpips{display:flex;gap:6px}.vpips i{width:14px;height:14px;border-radius:50%;background:#ffffff33}.vpips i.on{background:var(--y)}
.vstage{position:relative;border-radius:24px;overflow:hidden;box-shadow:0 8px 0 var(--shade);background:#8ccb74}
.vstage>svg{display:block;width:100%;height:auto;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.vil{cursor:grab;touch-action:none;outline:none}.vil.drag{cursor:grabbing}
.vil:focus-visible .ring,.vil.sel .ring{stroke:#ffd23f;stroke-width:4}
.vil .in{transition:transform .15s}.vil.drag .in{transform:scale(1.15)}
.vil.hop .in{animation:vhop .4s var(--ease-pop)}@keyframes vhop{0%{transform:scale(1.25,.75)}60%{transform:scale(.92,1.1)}100%{transform:none}}
.vstage.shake{animation:vsh .35s}@keyframes vsh{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}
.vil.wk .bob{animation:vbob .45s ease-in-out infinite alternate}@keyframes vbob{to{transform:translateY(-4px)}}
.vil .q{animation:vq .6s ease-in-out infinite alternate;cursor:pointer}@keyframes vq{to{transform:translateY(-5px)}}
.vsign{cursor:pointer;outline:none}.vsign.go .sg{animation:vsg .5s ease-in-out infinite alternate}@keyframes vsg{to{transform:scale(1.14)}}.vsign:focus-visible .sg{stroke:#ffd23f;stroke-width:3}
.zone{fill:#ffffff38;stroke:#fff;stroke-width:3;stroke-dasharray:8 6;opacity:0;transition:opacity .15s;pointer-events:none}
.zone.open{opacity:1}.zone.hot{fill:#ffd23faa;stroke:#ffd23f}
.pl{outline:none}.pl:focus-visible .zone{opacity:1;stroke:#ffd23f}
.pn{font:800 13px Nunito,sans-serif;fill:#1d1b3a;paint-order:stroke;stroke:#ffffffd0;stroke-width:4px;stroke-linejoin:round;pointer-events:none}
.num{font:700 17px Fredoka,sans-serif;fill:#1d1b3a}.pop{transform-box:fill-box;transform-origin:center;animation:pop .35s var(--ease-pop)}
.blades{transform-box:fill-box;transform-origin:center}.spin .blades{animation:vspin 5s linear infinite}@keyframes vspin{to{transform:rotate(360deg)}}
.cloud{animation:vcl 7s ease-in-out infinite alternate}@keyframes vcl{to{transform:translateX(16px)}}
.vbub{position:absolute;left:0;top:0;width:max-content;max-width:180px;background:#fff;color:#1d1b3a;border:0;border-radius:16px;padding:8px 12px;font:800 14px/1.25 Nunito,sans-serif;text-align:center;pointer-events:none;filter:drop-shadow(0 3px 0 #00000030)}
.vbub::after{content:"";position:absolute;left:calc(50% + var(--tip,0px));bottom:-9px;margin-left:-9px;border:9px solid transparent;border-bottom:0;border-top-color:#fff}
button.vbub{pointer-events:auto;cursor:pointer;touch-action:manipulation}button.vbub b{display:block;margin-top:6px;background:var(--S);color:var(--S-ink);border-radius:10px;padding:8px 14px;font:700 18px Fredoka,sans-serif;animation:vst .45s ease-in-out infinite alternate}@keyframes vst{to{transform:scale(1.08)}}
.vstrip{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;background:var(--panel);border-radius:18px;padding:8px 14px;margin-top:14px;min-height:74px;font-weight:800;line-height:1.3}
.vstrip[hidden]{display:none}.vstrip p{margin:0}.vstrip.only{grid-template-columns:minmax(0,1fr)}
.so{display:inline-flex;flex-wrap:wrap;gap:6px;margin-top:4px}.so span{border-radius:999px;padding:1px 10px;font-size:14px;color:var(--on)}.so .u{background:var(--I)}.so .d{background:var(--S)}
.vov{position:absolute;inset:0;background:#0b0d3a99;display:grid;place-items:center;padding:12px;overflow:auto;z-index:3}
.vcard{background:var(--panel);border-radius:22px;padding:clamp(14px,2.2vw,24px);width:min(100%,560px);animation:vin .25s var(--ease-out)}@keyframes vin{from{transform:translateY(16px);opacity:0}}
.vcard h2{font-size:clamp(21px,2.6vw,28px)}.vcard p{margin-bottom:.6em}.vcard .cta{margin-top:12px}
.vcard .eve{display:grid;grid-template-columns:minmax(0,200px) minmax(0,1fr);gap:16px;align-items:center}
.vcard .ask{display:grid;grid-template-columns:72px minmax(0,1fr);gap:12px;align-items:center}.vcard .ask h2{margin:0}
.ev{list-style:none;padding:0;margin:10px 0;display:grid;gap:6px}.ev li{background:var(--tint);border-radius:12px;padding:8px 12px;font-size:15px;line-height:1.35}
.vcard .opts .btn{min-height:48px;padding:8px 16px}
.vmx{width:100%;height:auto;display:block}.vmx text{font:700 17px Fredoka,sans-serif;fill:#1d1b3a}.vmx .tk{transform-box:fill-box;transform-origin:center;animation:pop .45s var(--ease-pop) backwards}.vmx rect.off{opacity:.25}
.vend{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:20px;align-items:start}
.vstage.end{overflow:visible;background:none;box-shadow:none}.vstage.end>svg,.vstage.end>.vbub{display:none}.vstage.end .vov{position:static;background:none;padding:0}.vstage.end .vcard{width:100%}
.vlaws{list-style:none;padding:0;margin:0;display:grid;gap:8px}.vlaws li{background:var(--tint);border-radius:14px;padding:8px 14px;font-size:16px;line-height:1.4}.vlaws b{display:block}
@media(max-width:640px){.vwrap{max-width:none}.vcard .eve{grid-template-columns:minmax(0,1fr);gap:8px}.vcard .eve svg{max-width:min(170px,42vw);margin:0 auto}.vend{grid-template-columns:minmax(0,1fr)}.vcard{font-size:16px}.vtop{gap:6px 10px}.vstep{padding:8px 12px;min-height:62px}.vstep b{font-size:16px}.vstrip{font-size:15px}.vov{padding:8px}}
</style>`);
$('svg[aria-hidden=true][width="0"]').insertAdjacentHTML('beforeend',`
<symbol id="i-grano" viewBox="0 0 24 24"><path d="M12 22V8" stroke="#a8741a" stroke-width="2" stroke-linecap="round"/><g fill="#f2c94c" stroke="#a8741a" stroke-width="1.2"><ellipse cx="12" cy="5" rx="2.4" ry="3.6"/><ellipse cx="8.6" cy="10" rx="2.2" ry="3.4" transform="rotate(-30 8.6 10)"/><ellipse cx="15.4" cy="10" rx="2.2" ry="3.4" transform="rotate(30 15.4 10)"/><ellipse cx="8.6" cy="15" rx="2.2" ry="3.4" transform="rotate(-30 8.6 15)"/><ellipse cx="15.4" cy="15" rx="2.2" ry="3.4" transform="rotate(30 15.4 15)"/></g></symbol>
<symbol id="i-legna" viewBox="0 0 24 24"><rect x="2" y="7" width="18" height="10" rx="5" fill="#b0773f" stroke="#6b4420" stroke-width="1.5"/><ellipse cx="18" cy="12" rx="4" ry="5" fill="#e8c08a" stroke="#6b4420" stroke-width="1.5"/><ellipse cx="18" cy="12" rx="1.6" ry="2.2" fill="none" stroke="#a0703c" stroke-width="1.2"/></symbol>
<symbol id="i-torta" viewBox="0 0 24 24"><path d="M3 12L20 6Q22 9 21 12Z" fill="#ff8fc8" stroke="#a83a74" stroke-width="1.3" stroke-linejoin="round"/><path d="M3 12H21V19H3Z" fill="#fbe7c6" stroke="#a83a74" stroke-width="1.3" stroke-linejoin="round"/><path d="M3 15.5H21" stroke="#ff8fc8" stroke-width="2"/><circle cx="17" cy="6" r="2.4" fill="#ff5a6e"/></symbol>
<symbol id="i-puff" viewBox="0 0 24 24"><g fill="#fff" stroke="#c9cbe0" stroke-width="1"><circle cx="8" cy="13" r="6"/><circle cx="16" cy="13" r="6"/><circle cx="12" cy="8" r="6"/></g></symbol><symbol id="i-star" viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7-6.2-3.6-6.2 3.6 1.4-7L2 9.3l7-.8z" fill="#ffd23f" stroke="#e0a800" stroke-width="1.2"/></symbol>
<symbol id="i-hand" viewBox="0 0 40 48"><path d="M14 4c3 0 5 2 5 5v11l12 3c4 1 6 4 5 8l-2 9c-1 4-4 6-8 6h-7c-3 0-5-1-7-4L3 29c-2-3 2-6 5-4l3 3V9c0-3 1-5 3-5z" fill="#fff" stroke="#1d1b3a" stroke-width="2.5" stroke-linejoin="round"/></symbol>`);

sec.innerHTML=`<div class="wrap"><div class="vwrap"><div class="vtop"><h1 id="vh">${_('Il Villaggio','The Village')}</h1><span class="vpips" id="vpips" role="img"></span><div class="vstep" id="vstep" aria-live="polite"></div></div>
<div class="vstage" id="vstage"><svg id="vmap" role="group" aria-label="${_('Mappa del villaggio','Village map')}"></svg></div>
<div class="vstrip only" id="vstrip" aria-live="polite"></div></div></div>`;
const map=$('#vmap'),stage=$('#vstage'),strip=$('#vstrip'),banner=$('#vstep');

let ac;
const TONE={I:[520,1040,'triangle'],H:[600,300,'sine'],B:[300,700,'square'],S:[700,90,'sine'],ok:[660,990,'triangle'],get:[700,880,'triangle'],build:[330,880,'triangle'],no:[240,140,'sawtooth'],up:[420,560,'sine']};
function beep(k,f=1){if($('#snd')?.getAttribute('aria-pressed')==='false')return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const[a,b,w]=TONE[k],t=ac.currentTime,o=ac.createOscillator(),q=ac.createGain();o.type=w;o.frequency.setValueAtTime(a*f,t);o.frequency.exponentialRampToValueAtTime(b*f,t+.2);q.gain.setValueAtTime(k==='get'?.03:.06,t);q.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(q).connect(ac.destination);o.start(t);o.stop(t+.3)}catch(e){}}

/* ---------- mappa: una disposizione larga e una per il telefono ---------- */
const LAY={
  l:{w:640,h:400,river:356,bridge:320,campo:[125,285],bosco:[95,135],granaio:[300,215],piazza:[330,315],torre:[475,135],mulino:[570,250],cucina:[465,305],nuvole:[320,100],casa:[205,120],casa2:[560,110]},
  p:{w:360,h:480,river:436,bridge:180,campo:[72,290],bosco:[58,166],granaio:[185,215],piazza:[190,345],torre:[300,130],mulino:[304,255],cucina:[290,375],nuvole:[188,92],casa:[42,404],casa2:[110,412]}};
const mq=matchMedia('(max-width:640px)');let Y;
const COL=['#b07cff','#ff8fc8','#4fd1c5','#c08a5a','#9aa94a','#7a8cff','#d6b4fc','#8fd3ff'];
const NAMES=['Ada','Bruno','Ciro','Dora','Elio','Fede','Gaia','Ivo','Lia','Mirko','Nina','Otto','Pia','Rino','Sole','Teo','Ugo','Vera','Zeno','Alba','Remo','Iris'];
/* chi è stato scoperto porta il segno della sua mascotte */
const MARK={I:'<rect x="46" y="18" width="8" height="12" rx="2" fill="#7d829e"/><circle cx="50" cy="12" r="10" fill="#ffd93d" stroke="#e0a800" stroke-width="2"/>',
  H:'<g fill="#fff" stroke="#c9cbe0" stroke-width="1.5"><circle cx="32" cy="34" r="11"/><circle cx="68" cy="34" r="11"/><circle cx="50" cy="27" r="13"/></g>',
  B:'<path d="M24 40l2-16 14 10zM76 40l-2-16-14 10z" fill="#7a6a8f"/><rect x="20" y="48" width="60" height="20" rx="10" fill="#1d1b3a"/>',
  S:'<g transform="rotate(-14 50 30)"><path d="M26 36Q50 2 74 36Z" fill="#c3c9d9"/><rect x="22" y="33" width="56" height="6" rx="3" fill="#9aa2b8"/><rect x="74" y="31" width="14" height="5" rx="2.5" fill="#9aa2b8"/></g>'};
const HATS=['',`<path d="M28 34Q50 12 72 34Z" fill="#3a3f6b"/><rect x="60" y="30" width="22" height="6" rx="3" fill="#3a3f6b"/>`,`<g transform="translate(66 30)"><g fill="#fff"><circle cy="-8" r="5"/><circle cx="8" r="5"/><circle cy="8" r="5"/><circle cx="-8" r="5"/></g><circle r="4" fill="#ffd23f"/></g>`,`<ellipse cx="50" cy="32" rx="34" ry="7" fill="#e8c56a"/><path d="M34 31Q50 10 66 31Z" fill="#e8c56a"/><rect x="34" y="26" width="32" height="5" fill="#8f2d2a"/>`,`<path d="M50 30l-14-8v16zM50 30l14-8v16z" fill="#4fd1c5" stroke="#1d6f68" stroke-width="2"/><circle cx="50" cy="30" r="4" fill="#1d6f68"/>`];
const face=v=>`<use href="#body" width="100" height="100" color="${v.col}"/>${v.known?MARK[v.type]:HATS[v.hat]}`+(v.st==='sleep'
  ?`<path d="M31 59q8 6 16 0M53 59q8 6 16 0" stroke="#1d1b3a" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="75" rx="5" ry="4" fill="#1d1b3a"/>`
  :`<circle cx="39" cy="58" r="8" fill="#fff"/><circle cx="61" cy="58" r="8" fill="#fff"/><circle cx="40" cy="59" r="3.8" fill="#1d1b3a"/><circle cx="62" cy="59" r="3.8" fill="#1d1b3a"/><path d="M42 74Q50 ${v.st==='wind'?86:80} 58 74" stroke="#1d1b3a" stroke-width="3.5" fill="${v.st==='wind'?'#6b0b1c':'none'}" stroke-linecap="round"/>`);
const ava=(v,s)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true">${face(v)}</svg>`;
const masc=(k,s)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><use href="#m-${k}"/></svg>`;

const tree=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-3" y="4" width="6" height="16" rx="2" fill="#6b4420"/><circle r="17" cy="-5" fill="#2f8f4e"/><circle cx="-5" cy="-11" r="6" fill="#4cb06c"/></g>`;
const house=`<rect x="-24" y="-28" width="48" height="36" rx="3" fill="#fbe7c6" stroke="#b08a5a" stroke-width="2"/><path d="M-32 -25L0 -54L32 -25Z" fill="#7a4b8f"/><rect x="-6" y="-12" width="13" height="20" rx="2" fill="#8a5a2b"/><rect x="-19" y="-19" width="9" height="9" fill="#8fd3ff"/><rect x="11" y="-19" width="9" height="9" fill="#8fd3ff"/>`;
const ART={
  campo(){let h='<rect x="-58" y="-34" width="116" height="60" rx="12" fill="#a86f3c"/>';for(let r=0;r<3;r++)for(let c=0;c<8;c++)h+=`<path d="M${-46+c*13} ${-6+r*14}v-13" stroke="#c99a2e" stroke-width="2.5"/><ellipse cx="${-46+c*13}" cy="${-21+r*14}" rx="3.2" ry="6" fill="#f2c94c"/>`;return h},
  bosco:()=>tree(-44,-34)+tree(-10,-48,1.1)+tree(26,-38)+tree(-58,-4,.9)+tree(52,-10,.95),
  granaio:()=>`<rect x="-31" y="-38" width="62" height="46" rx="4" fill="#c8453f"/><path d="M-38 -35L0 -62L38 -35Z" fill="#8f2d2a"/><rect x="-12" y="-18" width="24" height="26" fill="#fbe7c6"/><path d="M-12 -18l24 26M12 -18l-24 26" stroke="#c8453f" stroke-width="3"/>`,
  torre:()=>`<path d="M-18 12L-12 -46M18 12L12 -46M-16 -4L15 -24M16 -4L-15 -24" stroke="#6b4420" stroke-width="5" stroke-linecap="round"/><rect x="-24" y="-52" width="48" height="9" rx="3" fill="#b0773f"/><path d="M-26 -74L0 -94L26 -74Z" fill="#b5523b"/><path d="M-19 -52V-74M19 -52V-74" stroke="#6b4420" stroke-width="4"/>`,
  nuvole:()=>`<path d="M-76 22Q-50 -34 0 -34Q50 -34 76 22Z" fill="#6db65a"/><path d="M-40 8Q-20 -12 0 -12" stroke="#ffffff50" stroke-width="5" fill="none" stroke-linecap="round"/><g class="cloud"><use href="#i-puff" x="-74" y="-82" width="46" height="46"/><use href="#i-puff" x="24" y="-88" width="54" height="54"/></g>`,
  mulino:n=>`<path d="M-26 14L-${n>1?16:23} ${n>1?-58:-14}H${n>1?16:23}L26 14Z" fill="#f0d5a0" stroke="#a0703c" stroke-width="2.5"/><rect x="-7" y="-8" width="14" height="22" rx="2" fill="#8a5a2b"/>${n>1?'<path d="M-19 -56L0 -76L19 -56Z" fill="#b5523b"/>':''}${n>2?`<g class="blades">${[0,90,180,270].map(r=>`<rect x="-5" y="-100" width="11" height="42" rx="2" fill="#fff" stroke="#7d829e" stroke-width="2" transform="rotate(${r} 0 -56)"/>`).join('')}<circle cy="-56" r="5" fill="#7d829e"/></g>`:''}`,
  cucina(n){let h='<rect x="-46" y="-8" width="92" height="12" rx="4" fill="#b0773f"/><path d="M-38 4v16M38 4v16" stroke="#6b4420" stroke-width="6"/>';const k=Math.ceil(n/6);for(let i=0;i<k;i++){const w=66-i*13;h+=`<rect x="${-w/2}" y="${-24-i*15}" width="${w}" height="16" rx="5" fill="${i%2?'#ff8fc8':'#fbe7c6'}" stroke="#a83a74" stroke-width="1.5"/>`}if(n>=24)h+='<circle cy="-76" r="6" fill="#ff5a6e"/>';return h}};

/* ---------- stato ---------- */
let g=null,raf=0,last=0,drag=null,bubbles=[];
const vById=id=>g.vs.find(v=>v.id===+id);
const open=k=>k==='torre'?g.blt.includes('torre'):k==='nuvole'?g.hill:k==='cucina'?g.day===LAST:true;
const PL=['campo','bosco','piazza','torre','nuvole','cucina'];
const step=()=>DAYS[g.day].steps[g.si];
const here=k=>g.vs.filter(v=>v.at===k);
const guard=()=>here('torre').some(v=>v.st!=='sleep'&&(v.type==='I'||v.type==='H'));
const busy=()=>g.t<g.rest||step()[0]!=='know'&&g.t>(g.day===LAST?110:200)||g.vs.filter(v=>v.st==='wind').length>=(g.day===LAST?2:1);// non troppi guai insieme, un respiro fra uno e l'altro, e se la giornata va per le lunghe si calmano tutti
function addV(type,from){
  const v={id:++g.nid,name:g.names.pop()||'Ugo',type,col:COL[g.nid%COL.length],hat:g.nid%HATS.length,known:false,at:'piazza',x:Y.bridge,y:from||Y.h-12,cd:3,en:3,st:'',obs:[],today:{I:0,H:0,B:0,S:0},all:{I:0,H:0,B:0,S:0}};
  g.vs.push(v);makeV(v);return v}
function newGame(saved){
  g={day:0,si:0,grano:0,legna:0,torta:0,vs:[],blt:[],hill:false,cho:[],names:shuffle([...NAMES]),nid:0,on:false,fly:[],idle:0,guess:1,tB:0,tS:0,stop:0,wait:0};
  if(saved)Object.assign(g,saved,{vs:[]});
  drawMap();
  if(saved)for(const s of saved.vs){g.nid=s.id-1;const v=addV(s.type);Object.assign(v,s,{st:'',obs:[],cd:3});[v.x,v.y]=spot(v);paint(v)}
  if(saved){g.nid=saved.nid;g.names=saved.names}
}
const store=()=>{try{localStorage.setItem(SAVE,JSON.stringify({day:g.day,legna:g.legna,blt:g.blt,hill:g.hill,cho:g.cho,names:g.names,nid:g.nid,tB:g.tB,tS:g.tS,stop:g.stop,guess:g.guess,vs:g.vs.map(({id,name,type,col,hat,known,at,all})=>({id,name,type,col,hat,known,at,all}))}))}catch(e){}};
const load=()=>{try{return JSON.parse(localStorage.getItem(SAVE))}catch(e){return null}};
const wipe=()=>{try{localStorage.removeItem(SAVE)}catch(e){}};

/* ---------- disegno ---------- */
function drawMap(){
  Y=LAY[mq.matches?'p':'l'];map.setAttribute('viewBox',`0 0 ${Y.w} ${Y.h}`);
  const[gx,gy]=Y.granaio,path=k=>`M${gx} ${gy+8}Q${(gx+Y[k][0])/2} ${(gy+Y[k][1])/2+16} ${Y[k][0]} ${Y[k][1]+14}`;
  const rv=Y.river;
  map.innerHTML=`<g pointer-events="none"><rect width="${Y.w}" height="${Y.h}" fill="#8ccb74"/><g fill="#7fc067"><ellipse cx="${Y.w*.2}" cy="${Y.h*.55}" rx="110" ry="46"/><ellipse cx="${Y.w*.8}" cy="${Y.h*.3}" rx="120" ry="60"/><ellipse cx="${Y.w*.55}" cy="${Y.h*.8}" rx="130" ry="40"/></g>
<path d="${['campo','bosco','torre','mulino','piazza'].map(path).join('')}M${Y.piazza[0]} ${Y.piazza[1]}L${Y.bridge} ${rv+4}" stroke="#e6d19c" stroke-width="15" fill="none" stroke-linecap="round"/>
<rect y="${rv}" width="${Y.w}" height="${Y.h-rv}" fill="#4aa8e0"/><path d="M0 ${rv}H${Y.w}" stroke="#6b9e52" stroke-width="5"/><path d="${[.08,.3,.66,.88].map((f,i)=>`M${Y.w*f} ${rv+18+i%2*9}q8-6 16 0t16 0`).join('')}" stroke="#d9f0ff" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="${Y.bridge-22}" y="${rv-6}" width="44" height="${Y.h-rv+8}" fill="#b0773f"/><path d="${[4,14,24,34].map(d=>`M${Y.bridge-22} ${rv+d}h44`).join('')}" stroke="#6b4420" stroke-width="2"/></g>
<g id="vpl"></g><g id="vppl"></g><g id="vfx" pointer-events="none"></g><g id="vhand" pointer-events="none" style="display:none"><use href="#i-hand" width="34" height="41" x="-12" y="-4"/></g><rect id="vnight" width="${Y.w}" height="${Y.h}" fill="#0b0d3a" opacity="0" pointer-events="none" style="transition:opacity .8s"/>`;
  drawPlaces();g.vs.forEach(makeV);
}
const mulN=()=>g.blt.filter(b=>b.startsWith('mul')).length;
function drawPlaces(){
  const at=(k,h,x='')=>`<g transform="translate(${Y[k]})" ${x}>${h}</g>`,s=g.on&&step(),sb=s&&s[0]==='build'?s:null,mn=mulN();
  let h=at('casa',house)+(g.blt.includes('casa')?at('casa2',house):'');
  for(const k of ['nuvole','bosco','campo','piazza','torre','cucina'])if(open(k))h+=at(k,(ART[k]?`<g id="a-${k}">${ART[k](g.torta)}</g>`:'')+`<ellipse class="zone" data-z="${k}" rx="62" ry="38"/><text class="pn" y="${k==='piazza'?34:46}" text-anchor="middle">${PN[k]}</text>`,`class="pl" data-pl="${k}" role="button" tabindex="0" aria-label="${PN[k]}"`);
  if(mn)h+=at('mulino',ART.mulino(mn),g.day===LAST?'class="spin"':'');
  h+=at('granaio',ART.granaio()+`<g transform="translate(-34,12)"><rect width="68" height="${g.day===LAST?66:44}" rx="10" fill="#fff" stroke="#b08a5a" stroke-width="2"/>${['grano','legna',...(g.day===LAST?['torta']:[])].map((r,i)=>`<use href="#i-${r}" x="6" y="${3+i*20}" width="19" height="19"/><text class="num" id="n-${r}" x="44" y="${19+i*20}" text-anchor="middle">${g[r]}</text>`).join('')}</g>`);
  if(sb){const k=sb[1]==='casa'?'casa2':sb[1]==='torre'?'torre':'mulino',top=k==='mulino'&&mn?-96:-30;
    h+=at(k,`<g class="sg"><path d="M0 ${top+34}V${top+58}" stroke="#6b4420" stroke-width="6"/><rect x="-42" y="${top}" width="84" height="38" rx="9" fill="#ffd23f" stroke="#1d1b3a" stroke-width="2.5"/><use href="#i-legna" x="-34" y="${top+6}" width="26" height="26"/><text class="num" id="vcost" x="16" y="${top+25}" text-anchor="middle"></text></g>`,`class="vsign" id="vsign" role="button" tabindex="0" aria-label="${_('Costruisci','Build')}"`)}
  $('#vpl').innerHTML=h;sign();
}
function sign(){const e=$('#vsign');if(!e)return;const[,,c]=step();$('#vcost').textContent=Math.min(g.legna,c)+'/'+c;e.classList.toggle('go',g.legna>=c)}
function makeV(v){
  const e=document.createElementNS(NS,'g');e.setAttribute('class','vil');e.dataset.v=v.id;e.setAttribute('role','button');e.setAttribute('tabindex','0');
  v.el=e;$('#vppl').append(e);paint(v)}
function paint(v){
  if(!v.el)return;const ask=!v.known&&v.obs.length>1&&v.st!=='wind';
  v.el.setAttribute('aria-label',v.name+(v.known?', '+TN[v.type]:''));
  v.el.innerHTML=`<ellipse class="ring" rx="22" ry="8" fill="none" cy="2"/><g class="in"><g class="bob"><g transform="translate(-23,-43) scale(.46)">${face(v)}</g>${v.sack?'<path d="M10 -14q-4 14 8 15q14 0 10 -15l-5 -4h-8z" fill="#a0703c" stroke="#6b4420" stroke-width="2"/>':''}</g></g><text class="pn" y="14" text-anchor="middle" style="font-size:12px">${v.name}</text><rect class="bar" x="-16" y="-56" width="0" height="5" rx="2.5" fill="#ffd23f" stroke="#1d1b3a" stroke-width="1"/>${v.st==='sleep'?'<text class="num q" x="18" y="-38" fill="#fff">Zzz</text>':''}${ask?'<g class="q"><circle cy="-62" r="14" fill="#ffd23f" stroke="#1d1b3a" stroke-width="2.5"/><text class="num" y="-56" text-anchor="middle">?</text></g>':''}<circle r="27" cy="-20" fill="transparent"/>`;
  v.bar=$('.bar',v.el);v.face=v.st}
function num(r){const e=$('#n-'+r);if(e){e.textContent=g[r];e.classList.remove('pop');void e.getBoundingClientRect();e.classList.add('pop')}if(r==='legna')sign();if(r==='torta'&&$('#a-cucina'))$('#a-cucina').innerHTML=ART.cucina(g.torta);drawStep()}

/* oggetti che volano: si vede dove va a finire il guadagno */
function fly(icon,a,b,n,done){for(let i=0;i<n;i++){const e=document.createElementNS(NS,'use');e.setAttribute('href','#i-'+icon);e.setAttribute('width',24);e.setAttribute('height',24);e.style.display='none';$('#vfx').append(e);g.fly.push({e,a,b:typeof b==='function'?b(i):b,t:-i*.14,done})}}
const store1=r=>r==='torta'?[Y.cucina[0],Y.cucina[1]-30]:[Y.granaio[0],Y.granaio[1]+(r==='legna'?44:24)];
const gain=(v,r,n)=>fly(r,[v.x,v.y-30],store1(r),n,()=>{g[r]++;num(r);beep('get')});
const own=v=>{const r=resOf(v);fly(r==='torta'?'torta':'grano',[v.x+30,v.y-60],[v.x,v.y-24],1)};
const resOf=v=>v.at==='bosco'?'legna':v.at==='cucina'?'torta':v.at==='piazza'&&g.day===LAST&&g.torta>3&&g.grano<g.torta?'torta':'grano';
const hop=v=>{v.el.classList.remove('hop');void v.el.getBoundingClientRect();v.el.classList.add('hop');clearTimeout(v.ht);v.ht=setTimeout(()=>v.el.classList.remove('hop'),420)};
const stars=(x,y,n)=>fly('star',[x,y-40],i=>[x+Math.cos(i*6.28/n)*60,y-50+Math.sin(i*6.28/n)*40],n);
const shake=()=>{stage.classList.remove('shake');void stage.offsetWidth;stage.classList.add('shake')};
function burst(x,y){fly('puff',[x,y-20],i=>[x+Math.cos(i*1.3)*44,y-20+Math.sin(i*1.3)*30],5)}

/* ---------- fumetti e striscia ---------- */
function bubble(v,txt,dur,stopBtn){
  unbubble(v);const e=document.createElement(stopBtn?'button':'div');e.className='vbub';e.innerHTML=txt+(stopBtn?`<b>${_('Ferma!','Stop!')}</b>`:'');if(stopBtn)e.onclick=()=>stopV(v);
  stage.append(e);const b={v,e,t:dur,w:e.offsetWidth,h:e.offsetHeight};bubbles.push(b);place(b)}
function place(b){const W=stage.clientWidth,k=W/Y.w,x=b.v.x*k,cx=Math.max(b.w/2+6,Math.min(W-b.w/2-6,x)),top=b.v.y*k-52*k-b.h-6;b.e.style.transform=`translate(${cx-b.w/2}px,${Math.max(4,top)}px)`;b.e.style.setProperty('--tip',Math.max(-b.w/2+18,Math.min(b.w/2-18,x-cx))+'px')}
function unbubble(v){bubbles=bubbles.filter(b=>b.v!==v||(b.e.remove(),false))}
const pill=(n,w)=>n?`<span class="${n>0?'u':'d'}">${w} ${n>0?'+':'−'}${Math.abs(n)}</span>`:'';
const badges=(s,o)=>s||o?`<span class="so">${pill(s,_('per sé','for self'))}${pill(o,_('per gli altri','for the others'))}</span>`:'';
function tell(v,txt,s=0,o=0){strip.classList.toggle('only',!v);strip.innerHTML=(v?ava(v,44):'')+`<p>${txt} ${badges(s,o)}</p>`}
function note(v,q,txt,s,o){v.obs.push({txt,s:SIGN[q][0],o:SIGN[q][1]});v.today[q]++;v.all[q]++;tell(v,txt,s,o);if(!v.known&&v.obs.length===2)beep('up');paint(v)}

/* ---------- azioni ---------- */
function act(v){
  const p=v.at,k=v.type,work=GOOD[p];v.cd=5;
  if(p==='nuvole'){v.cd=7;if(k==='S'&&!bubbles.some(b=>b.v.at==='nuvole'))bubble(v,rnd(CLOUDS),2.6);return}
  if(p==='cucina'&&g.grano<2&&k!=='S'){v.cd=2;if(!g.noG||g.t-g.noG>7){g.noG=g.t;bubble(v,_('Manca il grano!','No wheat left!'),2)}return}
  const bake=()=>{if(p==='cucina'){g.grano-=2;num('grano')}};
  if(k==='S'||(g.day>=5&&k==='I'&&!g.oops&&v.known&&work&&Math.random()<.3)){// capita a tutti, una volta al giorno
    if(busy()){v.cd=1.2;return}
    if(k!=='S')g.oops=true;
    v.st='wind';v.idea=turn(IDEA[p],v);v.wt=g.day===4?3.6:3.1;paint(v);bubble(v,quo(v.idea[0]),99,true);beep('up');return}
  if(k==='B'){
    if(guard()&&p!=='torre'){
      if(!v.known){note(v,'B',_(`${v.name} allunga le mani, vede la guardia e fa finta di niente.`,`${v.name} reaches out, spots the guard and whistles innocently.`),0,0);v.cd=4;return}
      if(!work){v.cd=8;return}
      bake();gain(v,resOf(v),2);own(v);note(v,'I',_(`Con la guardia rubare non conviene: ${v.name} lavora.`,`With a guard around, stealing doesn't pay: ${v.name} works.`),1,2);beep('I');return}
    if(busy()||g[resOf(v)]<2){v.cd=1.5;if(work&&g[resOf(v)]<2){gain(v,resOf(v),1)}return}
    v.st='wind';v.wt=99;v.res=resOf(v);v.sack=true;paint(v);bubble(v,quo(rnd(PLOT)),99,true);beep('up');return}
  if(!work){v.cd=3;return}
  if(k==='H'&&!v.known){
    bake();gain(v,resOf(v),3);note(v,'H',turn(KIND[p],v)(v.name),-1,3);beep('H');
    if(--v.en<=0){v.st='sleep';paint(v);tell(v,_(`${v.name} ha dato tutto agli altri e non si regge in piedi. Un tocco per dargli la merenda!`,`${v.name} gave everything away and can't stand up. Tap to offer a snack!`))}
    return}
  bake();gain(v,resOf(v),2);own(v);note(v,'I',k==='H'?_(`«Va bene, però anche io!» ${v.name} aiuta tutti e si tiene la merenda.`,`"Fine, but me too!" ${v.name} helps everyone and keeps the snack.`):turn(GOOD[p],v)(v.name),1,2);beep('I');
}
function damage(v){// il guaio riesce
  if(v.type==='B'){const n=Math.min(3,g[v.res]);g[v.res]-=n;num(v.res);g.tB+=n;g.dB+=n;fly(v.res,store1(v.res),[v.x,v.y-20],n);
    note(v,'B',_(`${v.name} si porta via tutto quello che riesce. Chi ha lavorato resta senza.`,`${v.name} makes off with the goods. The ones who worked get nothing.`),n||1,-n||-1);beep('B')}
  else{const r=resOf(v),n=Math.min(r==='torta'?3:4,g[r]);g[r]-=n;num(r);g.tS+=n;g.dS+=n;const[x,y]=store1(r);burst(v.x,v.y);fly(r,[x,y],i=>[x-60+i*40,y+70],n);
    note(v,'S',`${quo(v.idea[0])} ${v.idea[1]}`,-1,-n||-1);beep('S')}
  g.streak=0;shake();calm(v)}
function calm(v){g.rest=g.t+3;v.st='';v.sack=false;v.cd=7;unbubble(v);paint(v)}
function stopV(v){
  if(v.st!=='wind')return;g.stop++;g.streak=(g.streak||0)+1;beep('ok',Math.min(2,1+(g.streak-1)*.12));stars(v.x,v.y,Math.min(8,4+g.streak));hop(v);
  if(v.type==='B')note(v,'B',_(`Beccato in tempo! ${v.name} voleva per sé la roba di tutti.`,`Caught in time! ${v.name} wanted everyone's stuff for self.`),0,0);
  else note(v,v.type==='S'?'S':'I',v.type==='S'?_(`«${v.idea[0]}» Fermata in tempo! Sarebbe finita male per tutti, anche per ${v.name}.`,`"${v.idea[0]}" Stopped in time! It would have ended badly for everyone, ${v.name} included.`):_(`Capita a tutti! ${v.name} ride e torna al lavoro.`,`It happens to everyone! ${v.name} laughs and gets back to work.`),0,0);
  if(g.streak>1)$('p',strip).insertAdjacentHTML('beforeend',`<span class="so"><span class="u">${_('fermati di fila','stopped in a row')}: ${g.streak}</span></span>`);
  calm(v);bubble(v,v.type==='B'?_('Uffa!','Drat!'):_('Ah. Già.','Oh. Right.'),1.3)}
function tapV(v){
  g.idle=0;
  if(v.st==='wind')return stopV(v);
  if(v.st==='sleep'){v.st='';v.en=3;v.cd=3;if(g.grano>0){g.grano--;num('grano')}beep('ok');paint(v);bubble(v,_('Gnam! Grazie!','Yum! Thank you!'),1.6);return}
  if(!v.known&&v.obs.length>1)return askCard(v);
  if(g.sel===v.id){select(null);return}
  select(v);tell(v,v.known?`<b>${v.name}</b>: ${ADV[v.type]}`:_(`<b>${v.name}</b>: guarda ancora un po' che cosa fa. Ora tocca un posto per mandarlo lì, oppure trascina.`,`<b>${v.name}</b>: watch a bit longer. Now tap a place to send them there, or drag.`))}
const ADV={I:_('fa bene a sé e agli altri. Chi lavora accanto va più veloce.','does good for self and others. Anyone working alongside goes faster.'),H:_('aiuta tutti, e adesso si ricorda anche di sé.','helps everyone, and now remembers self too.'),B:_('ruba quando conviene. Con una guardia sulla torre, lavora.','steals when it pays. With a guard in the tower, works.'),S:_('fa danni senza volerlo e senza guadagnarci. Meglio a contare le nuvole.','does harm without meaning to, and gains nothing. Better off counting clouds.')};
function select(v){zones(!!v);g.vs.forEach(o=>o.el.classList.toggle('sel',o===v));g.sel=v?v.id:0}
function send(v,k){
  if(!open(k))return;if(v.st==='wind')stopV(v);
  v.at=k;v.cd=v.st==='sleep'?3:4;v.hc=0;g.idle=0;select(null);beep('up');
  if(k==='torre'&&(v.type==='I'||v.type==='H')&&v.st!=='sleep')bubble(v,_('Da qui vedo tutto!','I can see everything!'),2)}

/* dove sta ognuno */
const OFF=[[0,0],[-42,2],[42,2],[-21,-30],[21,-30],[-62,-28],[62,-28],[0,-58],[-42,-60],[42,-60]];
function spot(v){const[x,y]=Y[v.at],i=here(v.at).indexOf(v),[a,b]=OFF[i%OFF.length],top=v.at==='torre'&&!i?-50:v.at==='torre'?14:v.at==='nuvole'?-8:12;return[x+a,y+b+top]}
function move(v,dt){
  if(drag?.v===v&&drag.moved)return;
  const robbing=v.st==='wind'&&v.type==='B',[tx,ty]=robbing?[store1(v.res)[0]+(v.x<Y.granaio[0]?-46:46),store1(v.res)[1]+10]:spot(v);
  const dx=tx-v.x,dy=ty-v.y,d=Math.hypot(dx,dy),sp=(robbing?34:110)*dt;
  if(d>sp){v.x+=dx/d*sp;v.y+=dy/d*sp;v.in=false}else{if(!v.in&&d>2)hop(v);v.x=tx;v.y=ty;v.in=true}
  if(v.st==='wind'){if(robbing?v.in&&(v.wt=Math.min(v.wt,1.6)-dt)<=0:(v.wt-=dt)<=0)damage(v);return}
  if(v.st==='sleep'||!v.in)return;
  if(g.day===LAST&&v.at==='nuvole'&&v.type==='S'&&g.t<90&&(v.hc=(v.hc||0)+dt)>14&&!g.vs.some(o=>o.type==='S'&&o.at!=='nuvole')){v.hc=0;v.at='piazza';v.cd=4;bubble(v,_('Nuvole finite! E adesso?','No clouds left! What now?'),2.4);return}
  const boost=v.type!=='I'&&here(v.at).some(o=>o!==v&&o.type==='I'&&o.known)?1.3:1;
  if((v.cd-=dt*boost)<=0)act(v)}

/* ---------- giornate ---------- */
function progress(){const[k,a,b]=step();
  return k==='grano'?[g.grano,a]:k==='legna'?[g.legna,a]:k==='know'?[g.vs.filter(v=>v.known).length,g.vs.length]:k==='build'?[g.legna,b]:k==='guard'?[guard()?1:0,1]:k==='hill'?[here('nuvole').some(v=>v.type==='S')?1:0,1]:[g.torta,a]}
function drawStep(){
  if(!g.on)return;const[c,m]=progress();banner.classList.remove('ok');const h=`<b>${stepText(step())}</b>`,bar=m>1?`<div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${m}" aria-valuenow="${Math.min(c,m)}"><i style="width:${Math.min(100,c/m*100)}%"></i></div>`:'';
  if(banner.dataset.k===h&&bar&&$('.prog i',banner)){$('.prog i',banner).style.width=Math.min(100,c/m*100)+'%';return}
  banner.dataset.k=h;banner.innerHTML=h+bar}
function pips(){const p=$('#vpips');p.innerHTML=Array.from({length:LAST},(_,i)=>`<i class="${i<g.day?'on':''}"></i>`).join('');p.setAttribute('aria-label',_(`Giorno ${g.day} di ${LAST}`,`Day ${g.day} of ${LAST}`));$('#vh').textContent=DAYS[g.day]?DAYS[g.day].t:_('Il Villaggio','The Village')}
function nextStep(){// il passo è fatto: festa breve, poi il prossimo
  g.si++;g.wait=0;beep('ok');
  if(g.si>=DAYS[g.day].steps.length){g.si--;g.over=1.4;banner.classList.add('ok');banner.dataset.k='';banner.innerHTML=`<b>${g.day===LAST?_('La torta è pronta!','The cake is ready!'):_('Giornata finita. Bravissimi!','Day done. Well played!')}</b>`;return}
  drawPlaces();drawStep()}
function check(){const[k]=step(),[c,m]=progress();if(k!=='build'&&c>=m)nextStep()}
function build(){const[,id,c]=step();if(g.legna<c){tell(null,_('Manca ancora legna: manda qualcuno nel bosco.','Not enough wood yet: send someone to the forest.'));return}
  g.legna-=c;g.blt.push(id);beep('build');const k=id==='casa'?'casa2':id==='torre'?'torre':'mulino';burst(...Y[k]);burst(Y[k][0],Y[k][1]-40);num('legna');nextStep();drawPlaces()}
function startDay(d){
  g.day=d;g.si=0;g.over=0;g.oops=false;g.t=g.rest=0;g.noG=0;g.dB=g.dS=0;g.grano=d===1?0:d===LAST?8:4;g.torta=0;g.on=true;if(d>3)g.hill=g.hill||g.vs.some(v=>v.known&&v.type==='S');
  g.vs.forEach(v=>{v.today={I:0,H:0,B:0,S:0};v.cd=3+Math.random()*2;v.hc=0;if(v.st){v.st='';v.sack=false;v.en=3;paint(v)}});
  store();pips();drawPlaces();$('#vnight').setAttribute('opacity',0);
  const N=DAYS[d].new,list=typeof N==='function'?N():N;
  list.forEach((t,i)=>{const v=addV(t,Y.h+i*34);setTimeout(()=>g.vs.includes(v)&&g.on&&bubble(v,rnd(HELLO),2.4),1500+i*900)});
  g.idle=d===1?9:0;banner.dataset.k='';drawStep();
  tell(null,d===1?_('Due abitanti, un campo, un bosco. Prendi un abitante e trascinalo al lavoro.','Two villagers, a field, a forest. Pick up a villager and drag them to work.'):d===4?_('Arriva qualcuno con una luce strana negli occhi. Quando vedi «Ferma!», tocca in fretta.','Someone arrives with a strange gleam in their eyes. When you see "Stop!", tap fast.'):d===LAST?_('Oggi il cielo è quasi sereno: sulla collina le nuvole finiscono presto. Occhio alla torta!','The sky is nearly clear today: the hill soon runs out of clouds. Mind the cake!'):list.length?_('C\'è gente nuova sul ponte. Dall\'aspetto non si capisce chi è: guarda che cosa fa.','New people on the bridge. You can\'t tell who they are by looking: watch what they do.'):'');
  run()}

/* ---------- carte sopra la mappa ---------- */
function card(html,fn){closeCard();const o=document.createElement('div');o.className='vov';o.innerHTML=`<div class="vcard" role="dialog" aria-modal="true">${html}</div>`;stage.append(o);
  o.onclick=e=>{const b=e.target.closest('button');if(b)fn(b,o)};$('button',o)?.focus({preventScroll:true});return o}
const closeCard=()=>$('.vov',stage)?.remove();
const paused=()=>!!$('.vov',stage);
function mxSvg(items,star,hi){// items: [svg, quadrante]
  const O={H:[0,0],I:[150,0],S:[0,150],B:[150,150]},n={I:0,H:0,B:0,S:0};
  let h=Object.keys(O).map(k=>`<rect x="${O[k][0]}" y="${O[k][1]}" width="150" height="150" style="fill:var(--${k})"${hi&&!hi.includes(k)?' class="off"':''}/><text x="${O[k][0]+75}" y="${k==='H'||k==='I'?22:292}" text-anchor="middle">${TN[k]}</text>`).join('');
  items.forEach(([s,q],i)=>{const c=n[q]++;h+=`<g transform="translate(${O[q][0]+8+(c%3)*46},${O[q][1]+(q==='H'||q==='I'?32:6)+(c/3|0)*44}) scale(.44)"><g class="tk" style="animation-delay:${.3+i*.18}s">${s}</g></g>`});
  if(star)h+=`<g transform="translate(${150+star[0]*100},${150-star[1]*100})"><path class="tk" style="animation-delay:1s" d="M0-24L7-8 24-7 11 4 15 21 0 12-15 21-11 4-24-7-7-8z" fill="#fff" stroke="#1d1b3a" stroke-width="3"/></g>`;
  return`<svg class="vmx" viewBox="0 0 300 300" role="img" aria-label="${_('La matrice','The matrix')}"><clipPath id="vmxc"><rect width="300" height="300" rx="18"/></clipPath><g clip-path="url(#vmxc)">${h}<path d="M150 0V300M0 150H300" stroke="#fff" stroke-width="4"/></g></svg>`}
const top4=c=>['I','H','B','S'].reduce((a,k)=>c[k]>c[a]?k:a,'I'),any=c=>c.I+c.H+c.B+c.S>0;

function intro(){
  const s=load(),ok=s&&s.day>1&&s.day<=LAST&&Array.isArray(s.vs);
  card(`<h2>${_('Sei il capo del villaggio','You\'re the village chief')}</h2><p>${_('Trascina gli abitanti al lavoro e guarda bene: c\'è chi aiuta, chi frega e chi combina pasticci. In sette giornate costruisci il mulino e fai la festa.','Drag the villagers to work and watch closely: some help, some cheat, some make a mess. In seven days, build the windmill and throw a party.')}</p><div class="cta">${ok?`<button class="btn" data-k="go">${_(`Continua dal giorno ${s.day}`,`Continue from day ${s.day}`)}</button>`:''}<button class="btn${ok?' alt':''}" data-k="new">${ok?_('Ricomincia','Start over'):_('Gioca','Play')}</button></div>`,
    b=>{closeCard();if(b.dataset.k==='go'){newGame(s);begin(s.day)}else{newGame();begin(1)}})}
/* prima legge: qualunque numero dici, ce n'è uno in più */
function begin(d){if($('.vwrap').getBoundingClientRect().bottom>innerHeight)$('.vwrap').scrollIntoView();
  if(d!==6)return startDay(d);
  card(`<h2>${_('Domani arriva altra gente','More people arrive tomorrow')}</h2><p>${_('Secondo te, quanti combinano guai come Pasticcio?','How many of them, do you think, make a mess like Muddle?')}</p><div class="cta">${[0,1,2].map(n=>`<button class="btn" data-n="${n}">${n===0?_('Nessuno','None'):n}</button>`).join('')}</div>`,b=>{g.guess=+b.dataset.n;closeCard();startDay(6)})}

/* le due domande, sempre le stesse */
function askCard(v){
  select(null);const ev=v.obs.slice(-2);let q=0;
  const o=card('',(b,o)=>{
    if(b.dataset.x){closeCard();paint(v);drawPlaces();drawStep();run();return}
    const yes=b.dataset.a==='1',right=SIGN[v.type][q]>0;
    if(yes!==right){beep('no');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');$('.msg',o).textContent=_('Rileggi qui sopra che cosa è successo.','Read again what happened, just above.');return}
    beep('ok');q++;q<2?draw(o):done(o)});
  const draw=o=>{const first=q===0,hi=first?null:SIGN[v.type][0]>0?['I','B']:['H','S'];
    $('.vcard',o).innerHTML=`<div class="ask">${ava(v,72)}<h2>${first?_(`${v.name} ci guadagna?`,`Does ${v.name} gain?`):_('E gli altri, ci guadagnano?','And do the others gain?')}</h2></div><ul class="ev">${ev.map(e=>`<li>${e.txt}</li>`).join('')}</ul><div class="choices"><button class="btn plus" data-a="1">${first?_('Ci guadagna','Gains'):_('Ci guadagnano','They gain')}</button><button class="btn minus" data-a="0">${first?_('Ci perde','Loses'):_('Ci perdono','They lose')}</button></div><p class="msg" style="margin:8px 0 0" aria-live="polite"></p>`;
    $('button',o).focus({preventScroll:true})};
  const WHAT={I:_('Da ora chi lavora accanto impara e va più veloce.','From now on, anyone working alongside learns and goes faster.'),H:_('Gli insegni a dire: «Va bene, però anche io!». Non si addormenterà più.','You teach them to say "Fine, but me too!". No more falling asleep.'),B:_('Ha un piano: ruba perché gli conviene. Se c\'è una guardia, non conviene più.','There\'s a plan: stealing pays. With a guard around, it doesn\'t.'),S:_('Non ha un piano: non ci guadagna nemmeno lui. Contro chi non ha un piano, la guardia non serve.','There\'s no plan: nobody gains, not even the one who did it. Against no plan, a guard is useless.')};
  const done=o=>{v.known=true;v.en=3;if(v.type==='S')g.hill=true;
    $('.vcard',o).innerHTML=`<div class="eve">${mxSvg([[`<use href="#m-${v.type}" width="100" height="100"/>`,v.type]],null,[v.type])}<div><p class="kick">${_(`${v.name} fa cose da`,`${v.name} acts like`)}</p><h2>${TN[v.type]}</h2><p>${WHAT[v.type]}</p><button class="btn" data-x="1">${_('Avanti','Go on')}</button></div></div>`;$('button',o).focus({preventScroll:true})};
  draw(o)}

function evening(){
  g.on=false;g.vs.forEach(v=>v.st==='wind'&&calm(v));bubbles.forEach(b=>b.e.remove());bubbles=[];g.fly.forEach(f=>f.e.remove());g.fly=[];hand(null);
  $('#vnight').setAttribute('opacity',.5);
  if(g.day===LAST)return finale();
  const d=g.day,it=g.vs.filter(v=>any(v.today)).map(v=>[face(v),top4(v.today)]);
  const T={
    1:[_('La domanda doppia','The double question'),_('Chi agisce ci guadagna? E gli altri? Con due domande ogni azione trova il suo posto. Oggi hanno vinto tutti.','Does the one who acts gain? Do the others? With two questions, every action finds its place. Today everyone won.')],
    2:[_('Troppo buoni','Too kind'),_('Lavorare per tutti va bene, addormentarsi dalla fame no. Aiutare è intelligente quando ci stai bene anche tu.','Working for everyone is fine, collapsing from hunger isn\'t. Helping is clever when you\'re all right too.')],
    3:[_('Il bandito ha un piano','The bandit has a plan'),_(`${g.dB?`Il bandito ha preso ${g.dB} per sé`:'Hai fermato ogni furto'}. Quello che perdono gli altri, lo guadagna lui: per questo si può prevedere, e basta una guardia.`,`${g.dB?`The bandit took ${g.dB}`:'You stopped every theft'}. What the others lose, the bandit gains: that makes bandits predictable, and one guard is enough.`)],
    4:[_('Terza legge: la legge d\'oro','Law 3: the golden law'),_(`${g.dS?`Oggi i pasticci sono costati ${g.dS}. Chi ci ha guadagnato?`:'Hai fermato ogni pasticcio in tempo. Chi ci avrebbe guadagnato?'} Nessuno. Stupido è chi fa danni agli altri senza guadagnarci niente.`,`${g.dS?`Today's messes cost ${g.dS}. Who gained?`:'You stopped every mess in time. Who would have gained?'} Nobody. Stupid is harming others while gaining nothing.`)],
    5:[_('Seconda legge: non si vede da fuori','Law 2: it doesn\'t show'),_('Cappello, colore, nome: nessun indizio. Si capisce solo da quello che fanno. E ogni tanto un pasticcio scappa anche ai migliori.','Hat, colour, name: no clue at all. Only actions tell. And now and then even the best make a mess.')],
    6:[_('Prima legge: sono più di quanti pensi','Law 1: there are more than you think'),_(`Avevi detto ${g.guess}, erano ${g.guess+1}. Se dicevi ${g.guess+1}, erano ${g.guess+2}. Cipolla direbbe: succede sempre.`,`You said ${g.guess}, it was ${g.guess+1}. Had you said ${g.guess+1}, it would have been ${g.guess+2}. Cipolla would say: it always happens.`)]}[d];
  const D=DIL[d];
  card(`<div class="eve">${mxSvg(it)}<div><p class="kick">${_(`Sera del giorno ${d}`,`Evening of day ${d}`)}</p><h2>${T[0]}</h2><p>${T[1]}</p><button class="btn" data-k="n">${D?_('E tu, capo?','And you, chief?'):_('Domani','Tomorrow')}</button></div></div>`,(b,o)=>{
    if(b.dataset.k==='n'&&D){$('.vcard',o).innerHTML=`<h2>${D.t}</h2><div class="opts">${D.c.map((c,i)=>`<button class="btn alt" data-c="${i}">${c[1]}</button>`).join('')}</div>`;$('button',o).focus({preventScroll:true});o.scrollTop=0;return}
    if(b.dataset.c){const c=D.c[b.dataset.c],q=c[0];g.cho.push(q);beep(q);$('.vcard',o).innerHTML=`<div class="eve">${mxSvg([],SIGN[q].map(n=>n*.6),[q])}<div><p class="kick">${_('La tua scelta è da','Your choice was')}</p><h2>${TN[q]}</h2><p>${c[2]}</p><button class="btn" data-k="d">${_('Domani','Tomorrow')}</button></div></div>`;$('button',o).focus({preventScroll:true});return}
    closeCard();begin(d+1)})}

function finale(){
  wipe();beep('build');const n={I:0,H:0,B:0,S:0};g.cho.forEach(q=>n[q]++);
  const me=top4(n),avg=[0,1].map(i=>g.cho.reduce((a,q)=>a+SIGN[q][i],0)/(g.cho.length||1)*.75);
  const ME={I:_('Quando vinci tu, vincono anche i vicini. Infatti sono tutti alla festa.','When you win, the neighbours win too. That\'s why they\'re all at the party.'),H:_('I vicini ti adorano. Il tuo villaggio vorrebbe anche un po\' di zuppa.','The neighbours adore you. Your own village would like some soup too.'),B:_('Al tuo villaggio va benissimo. I vicini hanno chiuso il ponte.','Your village is doing great. The neighbours have closed the bridge.'),S:_('I vicini stanno peggio, voi pure. Domani si può scegliere diverso.','The neighbours are worse off, and so are you. Tomorrow you can choose differently.')}[me];
  const W=[[_('Sono più di quanti pensi','There are more than you think'),_(`Ne aspettavi ${g.guess}: erano ${g.guess+1}.`,`You expected ${g.guess}: it was ${g.guess+1}.`)],
    [_('Non si vede da fuori','It doesn\'t show'),_('Il cappello non diceva niente, le azioni sì.','The hat told you nothing, the actions did.')],
    [_('Fa danni e non ci guadagna','Harm with no gain'),g.tS?_(`I pasticci sono costati ${g.tS}, e non ce li ha nessuno.`,`The messes cost ${g.tS}, and nobody has them.`):_('Li hai fermati tutti. A nessuno avrebbero fruttato niente.','You stopped them all. They would have done nobody any good.')],
    [_('Non sottovalutarli','Don\'t underestimate them'),_(`Guai fermati al volo: ${g.stop}. Bastava distrarsi un attimo.`,`Trouble stopped in time: ${g.stop}. One moment's distraction was enough.`)],
    [_('È il tipo più pericoloso','The most dangerous type'),_(`Il bandito ha un piano: ti è bastata una guardia. Lo stupido non ha piani: ti ci sono volute le nuvole.`,`The bandit has a plan: one guard was enough. The stupid one has no plan: it took a sky full of clouds.`)]];
  stage.classList.add('end');strip.hidden=true;
  const o=card(`<p class="kick">${_('Il mulino gira, la torta è in tavola','The windmill is turning, the cake is on the table')}</p><h2>${_('Festa al villaggio!','Party in the village!')}</h2><div class="vend"><div>${mxSvg(g.vs.filter(v=>any(v.all)).map(v=>[face(v),v.type]),avg)}<p class="cap">${_('La stella sei tu: le tue scelte con i vicini.','The star is you: your choices with the neighbours.')}</p></div><div><div class="ask" style="margin-bottom:10px">${masc(me,72)}<div><p class="kick">${_('Tu, capo, hai scelto quasi sempre da','You, chief, mostly chose like')}</p><h2>${TN[me]}</h2></div></div><p>${ME}</p><h3>${_('Le cinque leggi, viste da te','The five laws, as you saw them')}</h3><ol class="vlaws">${W.map(([a,b],i)=>`<li><b>${i+1}. ${a}</b>${b}</li>`).join('')}</ol><div class="cta"><button class="btn" data-k="again">${_('Rigioca','Play again')}</button><a class="btn alt" href="#${_('specchio','mirror')}">${_('E io? Lo specchio','And me? The mirror')}</a></div></div></div>`,
    ()=>{stage.classList.remove('end');strip.hidden=false;closeCard();newGame();begin(1)});
  banner.classList.remove('ok');banner.dataset.k='';banner.innerHTML=`<b>${_('Sette giornate, un mulino e una torta.','Seven days, one windmill and one cake.')}</b>`;o.scrollIntoView({block:'nearest'})}

/* ---------- la mano che mostra cosa fare ---------- */
let hk='';
function hand(h){const e=$('#vhand');if(!e)return;if(!h){if(hk){e.style.display='none';hk=''}return}
  const k=(g.t%1.8)/1.8,m=h.b?Math.min(1,Math.max(0,(k-.15)/.6)):0,b=h.b||h.a,press=h.b?0:Math.sin(k*12)*5;
  e.style.display='';hk='1';e.setAttribute('transform',`translate(${h.a[0]+(b[0]-h.a[0])*m},${h.a[1]+(b[1]-h.a[1])*m+press})`)}
function hint(){
  if(g.idle<(g.day===1?2.5:7)||drag||g.over)return null;
  const V=v=>[v.x,v.y-16],to=(v,k)=>({a:V(v),b:[Y[k][0],Y[k][1]-4]}),[k,a,b]=step();let v;
  if(v=g.vs.find(v=>v.st==='sleep'))return{a:V(v)};
  if(v=g.vs.find(v=>!v.known&&v.obs.length>1&&v.st!=='wind')){if(k==='know')return{a:[v.x,v.y-60]}}
  if(k==='build'&&g.legna>=b){const p=Y[a==='casa'?'casa2':a==='torre'?'torre':'mulino'];return{a:[p[0]+14,p[1]-(a==='mul2'||a==='mul3'?74:8)]}}
  if(k==='hill'||g.hill&&g.vs.some(v=>v.known&&v.type==='S'&&v.at!=='nuvole'))if(v=g.vs.find(v=>v.known&&v.type==='S'&&v.at!=='nuvole'))return to(v,'nuvole');
  if((k==='guard'||g.blt.includes('torre')&&g.vs.some(v=>v.known&&v.type==='B'))&&!guard()&&(v=g.vs.find(v=>v.known&&(v.type==='I'||v.type==='H')&&v.st!=='sleep')))return to(v,'torre');
  const need=k==='build'||k==='legna'?'bosco':k==='cake'&&g.grano>3?'cucina':'campo';
  if(k==='know'&&(v=g.vs.find(v=>!v.known&&v.obs.length<2&&v.at==='piazza')))return to(v,'campo');
  if(v=g.vs.find(v=>v.at==='piazza'&&!(v.known&&v.type==='S')))return to(v,need);
  if((need!=='campo'||k==='grano')&&!here(need).length&&(v=g.vs.find(v=>v.at!=='torre'&&v.at!=='nuvole')))return to(v,need);
  if(need==='bosco'&&here('bosco').length<2&&here('campo').length>2&&(v=here('campo').find(v=>v.known)))return to(v,need);
  return null}

/* ---------- ciclo ---------- */
function tick(dt){
  g.t+=dt;g.idle+=dt;
  for(const v of [...g.vs])move(v,dt);
  for(const f of g.fly){f.t+=dt/.6;if(f.t>=1){f.e.remove();f.done?.()}else if(f.t>0){const k=f.t,e=f.e;e.style.display='';e.setAttribute('x',f.a[0]+(f.b[0]-f.a[0])*k-12);e.setAttribute('y',f.a[1]+(f.b[1]-f.a[1])*k-Math.sin(k*Math.PI)*34-12)}}
  g.fly=g.fly.filter(f=>f.t<1);
  for(const b of [...bubbles])if((b.t-=dt)<=0)unbubble(b.v);
  if(g.over){if((g.over-=dt)<=0){g.over=0;evening()}}else if((g.wait+=dt)>.4)check()}
function frame(t){
  raf=0;if(sec.hidden||!g||!g.on)return;
  let dt=Math.min(.25,(t-(last||t))/1000);last=t;
  if(!paused())while(dt>0&&g.on&&!paused()){tick(Math.min(dt,.05));dt-=.05}
  if(!g.on)return;
  for(const v of g.vs){if(v.face!==v.st)paint(v);v.el.setAttribute('transform',`translate(${v.x.toFixed(1)},${v.y.toFixed(1)})`);const w=v.in&&!v.st&&GOOD[v.at];v.el.classList.toggle('wk',!!w);v.bar.setAttribute('width',w?Math.max(0,Math.min(32,32*(1-v.cd/5))):0)}
  if(!drag)[...g.vs].sort((a,b)=>a.y-b.y).forEach((v,i)=>{const p=$('#vppl');if(p.children[i]!==v.el)p.insertBefore(v.el,p.children[i])});
  bubbles.forEach(place);hand(paused()?null:hint());
  raf=requestAnimationFrame(frame)}
const run=()=>{if(!raf){last=0;raf=requestAnimationFrame(frame)}};

/* ---------- mani del giocatore ---------- */
const pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse());
const near=p=>PL.filter(open).map(k=>[k,Math.hypot((p.x-Y[k][0])/1.5,p.y-Y[k][1])]).sort((a,b)=>a[1]-b[1]).find(a=>a[1]<52)?.[0];
const zones=(on,hot)=>map.querySelectorAll('.zone').forEach(z=>{z.classList.toggle('open',on);z.classList.toggle('hot',z.dataset.z===hot)});
map.addEventListener('touchstart',e=>{if(e.target.closest('.vil'))e.preventDefault()},{passive:false});// iOS: trascinare un abitante non fa scorrere la pagina
map.addEventListener('pointerdown',e=>{
  if(!g?.on||paused())return;const el=e.target.closest('.vil');if(!el)return;
  const p=pt(e);drag={v:vById(el.dataset.v),x:p.x,y:p.y,moved:false,id:e.pointerId};map.setPointerCapture(e.pointerId)});
map.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;const p=pt(e),v=drag.v;
  if(!drag.moved&&Math.hypot(p.x-drag.x,p.y-drag.y)<8)return;
  if(!drag.moved){drag.moved=true;if(v.st==='wind')stopV(v);v.el.classList.add('drag');$('#vppl').append(v.el)}
  v.x=p.x;v.y=p.y+18;g.idle=0;zones(true,near(p))});
const drop=e=>{
  if(!drag||e.pointerId!==drag.id)return;const{v,moved}=drag;drag=null;v.el.classList.remove('drag');zones(false);
  if(!g.on||paused())return;
  if(!moved){if(e.type==='pointerup')tapV(v);return}
  const k=e.type==='pointerup'&&near(pt(e));if(k)send(v,k)};
map.addEventListener('pointerup',drop);map.addEventListener('pointercancel',drop);
function press(t){if(!g?.on||paused())return;if(t.closest('#vsign'))return build();const p=t.closest('[data-pl]');if(p&&g.sel){const v=vById(g.sel);if(v)send(v,p.dataset.pl)}}
map.addEventListener('click',e=>{if(e.target.closest('.vil')||!g?.on||paused())return;const v=!e.target.closest('#vsign')&&g.sel&&vById(g.sel),k=v&&near(pt(e));k?send(v,k):press(e.target)});
map.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();const el=e.target.closest('.vil');if(el&&g?.on&&!paused())tapV(vById(el.dataset.v));else press(e.target)});
mq.addEventListener('change',()=>{if(!g)return;drawMap();g.vs.forEach(v=>[v.x,v.y]=spot(v))});

function onRoute(){if(sec.hidden)return;if(!g){newGame();pips();banner.innerHTML=`<b>${_('Chi aiuta, chi frega, chi combina pasticci?','Who helps, who cheats, who makes a mess?')}</b>`;tell(null,_('Dura circa dieci minuti. Il villaggio si ricorda a che giorno sei.','It takes about ten minutes. The village remembers which day you\'re on.'));intro()}else if(g.on)run()}
addEventListener('hashchange',onRoute);onRoute();
})();
