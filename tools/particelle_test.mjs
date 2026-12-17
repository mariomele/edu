// Prova della fisica del Gioco delle Particelle: node tools/particelle_test.mjs
import fs from 'node:fs';import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../particelle/index.html',import.meta.url),'utf8');
const src=html.split('/*LOGICA')[1].split('/*FINE LOGICA*/')[0];
const L=new Function('/*LOGICA'+src+';return{somma,scontro,CACCE,daSigla,BOTTOM,gomito,HIGGS,MAXN,caricaTre,posto,LIBERI,gap,treGetti,nebbia,coppiaTop,massa,TERNE,MTOP}')();
// le spinte di lato fanno sempre pari, neutrini compresi
const pari=ev=>{const[x,y]=L.somma(ev);assert(Math.hypot(x,y)<1e-6)};
for(const[id,c]of Object.entries(L.CACCE))for(let i=0;i<400;i++){
 for(const s of c.si){const ev=L.daSigla(s);pari(ev);assert(c.ok(ev),`${id}: ${s} doveva andare bene`)}
 for(const s of c.no){const ev=L.daSigla(s);pari(ev);assert(!c.ok(ev),`${id}: ${s} non doveva andare bene`)}
}
for(const l of L.LIBERI)for(let i=0;i<200;i++)pari(L.daSigla(l[1]));
// tre getti: uno ha chiaramente meno energia degli altri, e la somma fa zero
for(let i=0;i<400;i++){const ev=L.treGetti(),p=ev.map(o=>o.p).sort((a,b)=>a-b);pari(ev);assert(ev.length===3&&p[1]-p[0]>12)}
// la V: il vertice sta dentro la foto e nessun raggio di passaggio ci va sopra
for(const n of[1,2,4])for(let i=0;i<60;i++){const f=L.nebbia(n);assert(f.v.every(x=>x>60&&x<540));for(const t of f.altre)for(const[x,y]of t)assert(Math.hypot(x-f.v[0],y-f.v[1])>34);for(const t of f.due)assert.deepEqual(t[0],f.v)}
// il gomito della terza caccia ai fantasmi: una riga sola si piega, e il punto sta dentro la lastra
for(const n of[2,3,5])for(let i=0;i<200;i++){const{g,T}=L.gomito(n),p=T.filter(t=>t.length===3);assert(T.length===n&&p.length===1);assert.deepEqual(p[0][1],g);assert(g.every(x=>x>.15&&x<.85))}
// massa invariante: due fotoni opposti da 45,6 GeV fanno 91,2; una sola terna di getti fa un top
assert(Math.abs(L.massa([{a:0,p:45.6},{a:Math.PI,p:45.6}])-91.2)<1e-9);
for(let i=0;i<300;i++){const{js,buona}=L.coppiaTop(),b=L.TERNE.filter(t=>Math.abs(L.massa(t.map(i=>js[i]))-L.MTOP)<14);assert.deepEqual(b,[buona])}
// il neutrino esce dalla parte opposta alla somma delle altre spinte
for(const t of['e','mj','xj'])for(let i=0;i<400;i++){const ev=L.scontro([...t],1),n=ev.find(o=>o.k==='n'),[x,y]=L.somma(ev.filter(o=>o!==n));assert(L.gap(n.a,Math.atan2(-y,-x))<1e-6)}
// con abbastanza scontri le montagne superano 5 sigma, la pianura quasi mai
const N=L.MAXN;for(const f of[L.BOTTOM,L.HIGGS]){let pia=0,prove=0;
 for(let t=0;t<150;t++){const g=f();g.aggiungi(N);
  for(const p of g.picchi)assert(Math.max(...[-1,0,1].map(d=>g.sigma(g.u(p.m)+d/g.n)))>5,`${p.id} sotto 5 sigma`);
  for(let i=0;i<g.n;i++){const x=(i+.5)/g.n;if(g.picchi.every(p=>Math.abs(x-g.u(p.m))*g.n>6)){prove++;if(g.sigma(x)>5)pia++}}}
 assert(pia/prove<.001,`troppe montagne false: ${pia}/${prove}`)}
assert.deepEqual(['uud','udd','uuu','ddd'].map(L.caricaTre),[1,0,2,-1]);
const P={1:[1,1],2:[18,1],5:[13,2],26:[8,4],57:[3,8],71:[17,8],72:[4,6],79:[11,6],86:[18,6],118:[18,7]};
for(const z in P)assert.deepEqual(L.posto(+z),P[z],'elemento '+z);
assert.equal(new Set(Array.from({length:118},(_,i)=>L.posto(i+1).join())).size,118);
// ogni missione ha almeno una creatura, ogni parola ha la sua figura, ogni battuta ha otto ottavi
const js=html.slice(html.indexOf('/*FINE LOGICA*/')),blocco=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b,js.indexOf(a)));
const PZt=blocco('PZ={','MIS=');const mis=[...blocco('const MIS=[','];').matchAll(/\['[^']+','[^']+','([^']+)','#/g)].map(x=>x[1]);assert.equal(mis.length,17);
// ogni missione svela una creatura sola, e la scheda della creatura porta a quella missione
mis.forEach((k,i)=>assert(new RegExp(`(^|\\n)${k}:\\{s:.*?,m:${i+1},`).test(PZt),`missione ${i+1}: ${k}`));assert.equal(new Set(mis).size,17);
const par=[...blocco('const CAPI=',';').matchAll(/'(\w{2,4})'/g)].map(x=>x[1]),fig=blocco('const FIG={','const TELE')+blocco('Object.assign(FIG,','const VISITA');
assert.equal(new Set(par).size,36);for(const k of par)assert(new RegExp(`\\b${k}(\\(c,t\\)|:\\(c,t\\))`).test(fig),'parola senza figura: '+k);
const mel=[...blocco('MEL=[',']').matchAll(/'([^']+)'/g)].map(x=>x[1]);assert(mel.length===16&&mel.every(x=>x.length===8));
// quanto resta indietro il protone dell'LHC rispetto alla luce, e quanti giri fa
const gam=6800/.938272,be=Math.sqrt(1-1/gam**2);assert(Math.abs(299792458*(1-be)-3)<.3);assert(be>.99999999);assert(Math.abs(299792.458*be/26.659-11245)<2);
// il sentiero tocca una volta sola le 17 missioni, le 4 forze e la sfida finale; il cannone di Newton va in orbita solo nel verde
const perc=[...js.match(/const PERC=\[([^\]]+)/)[1].matchAll(/'(\w+)'/g)].map(x=>x[1]);assert.equal(new Set(perc).size,22);assert.equal(perc.length,22);
for(let i=1;i<=17;i++)assert(perc.includes('m'+i));for(let i=1;i<=5;i++)assert(perc.includes('f'+i));
const guai=[...blocco('const GUAI=[','const CIMA').matchAll(/^ \['(g[efdg])'/gm)].map(x=>x[1]);for(const k of['ge','gf','gd','gg'])assert.equal(guai.filter(x=>x===k).length,3,'guai sbilanciati: '+k);
const V=new Function('const TAU=Math.PI*2;'+blocco('const TERRA=[',';')+';'+js.match(/const forza2v=.*/)[0]+'\n'+js.match(/function volo\(v\).*/)[0]+';return p=>volo(forza2v(p)).es')();
for(let p=0;p<=1;p+=.01){const q=V(p);if(p<.375)assert.equal(q,'cade',p);else if(p>.385&&p<.655)assert.equal(q,'orbita',p);else if(p>.665)assert.equal(q,'via',p)}
// chi aveva giocato alle 12 missioni ritrova le stelle sulle tappe giuste
const sal=js.slice(js.indexOf('if(!sv.v){')).split('\n')[0],pas=new Function('sv',sal+';return sv');
assert.deepEqual(pas({st:{m1:3,m9:2,m12:1,f1:3}}),{st:{m1:3,m2:3,m12:2,m9:2,m11:2,m17:1,f1:3},v:2});assert.deepEqual(pas({v:2,st:{m1:3}}),{v:2,st:{m1:3}});
// costruisci il mondo: dentro ogni cosa si arriva al quark up, e le mani degli atomi bastano per ogni molecola
const DEN=new Function(blocco('const DEN=','};')+'};return DEN')();for(let k in DEN){let n=0;while(DEN[k][0]&&n++<9)k=DEN[k][0];assert.equal(k,'u')}
// corse: carica, massa, forza forte e muri di ogni creatura sono quelli veri; a ogni bivio dei visibili passa una strada sola
const R=new Function(blocco('const INDOLE=','/* la pista')+blocco('const PISTA=','/* che cosa vola')+blocco('const puoP=','const CAR=')+';return{INDOLE,PISTA,puoP}')(),K=Object.keys(R.INDOLE),Q=k=>R.INDOLE[k].q;
assert.deepEqual([...K].sort(),[...mis].sort());assert.deepEqual(Object.keys(R.PISTA).sort(),[...K].sort());
for(const k of K){const i=R.INDOLE[k];assert.equal(!!i.f,'udscbtg'.includes(k),k);assert.equal(!!i.p,['m','ne','nm','nt'].includes(k),k);assert(Math.abs(i.q-('uct'.includes(k)?2/3:'dsb'.includes(k)?-1/3:['e','m','ta','W'].includes(k)?-1:0))<1e-9,k);assert.equal(i.n===1,'yg'.includes(k),k)}
const GeV={u:.00216,d:.0047,e:.000511,y:0,g:0,m:.10566,s:.0935,ne:0,nm:0,nt:0,ta:1.77693,c:1.273,b:4.183,W:80.369,Z:91.188,H:125.2,t:172.56};
const o=K.filter(k=>k[0]!=='n').sort((a,b)=>GeV[a]-GeV[b]);for(let i=1;i<o.length;i++)assert(GeV[o[i]]===GeV[o[i-1]]||R.INDOLE[o[i]].n<=R.INDOLE[o[i-1]].n+1e-9||GeV[o[i]]<.01,'neve: '+o[i]);
for(const k of K){let c=k;for(const p of R.PISTA[k]){if(Array.isArray(p)){const n=p.filter(t=>R.puoP(c,t)).length;assert(k[0]==='n'?n===2:n===1,'bivio '+k)}else if(p.startsWith('dec:')){const d=p.slice(4);assert(GeV[d]<GeV[c]&&K.includes(d),'decade in uno più pesante: '+k);c=d}else if(p.startsWith('ber:'))assert.equal(p.slice(4),{ne:'e',nm:'m',nt:'ta'}[k])}}
const mp=.938272;for(const[k,n]of[['W',86],['Z',97],['t',184],['H',133]])assert.equal(Math.round(GeV[k]/mp),n,k);
assert(GeV.ta/GeV.e>3450&&GeV.ta/GeV.e<3500);assert(GeV.c/GeV.u>570&&GeV.c/GeV.u<600);assert(GeV.b/GeV.d>870&&GeV.b/GeV.d<900);
// stampe: 22 schede e 27 carte riempiono fogli interi
const nS=[...js.match(/const ORD=\[([^\]]+)/)[1].matchAll(/'(\w+)'/g)].length;assert.equal(nS,17);assert.equal((nS+5)%2,0);assert.equal((nS+5+[...blocco('const EXT=',']];').matchAll(/\['/g)].length)%9,0);
console.log('fisica a posto');
