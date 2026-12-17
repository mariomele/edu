/* Il Tavolo di Nash / Nash's Table: un solo motore per le due lingue. L(italiano, inglese) sceglie in base a <html lang>. */
{
const EN=document.documentElement.lang==='en',L=(i,e)=>EN?e:i;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);

/* ---------- salvataggio: st = stelle per partita; done = vecchia versione, vale una stella ---------- */
let S={};try{S=JSON.parse(localStorage.getItem('nash1'))||{}}catch(e){}
S.st=S.st||{};if(S.snd===undefined)S.snd=true;
for(const [k,n] of Object.entries({rigori:1,dilemma:3,equilibri:4,torneo:8}))if(S.done&&S.done[k]&&!S.st[n])S.st[n]=1;
const save=()=>{try{localStorage.setItem('nash1',JSON.stringify(S))}catch(e){}};

/* ---------- suoni ---------- */
let ac;
const beep=(f,d=.12,t='triangle',v=.12,w=0)=>{if(!S.snd)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+w;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d)}catch(e){}};
const yay=()=>[523,659,784].forEach((f,i)=>beep(f,.16,'triangle',.12,i*.08)),nope=()=>{beep(230,.16,'sawtooth',.05);beep(170,.24,'sawtooth',.05,.12)},tic=()=>beep(440,.05),fan=()=>[523,523,523,698,880].forEach((f,i)=>beep(f,.22,'triangle',.13,i*.12));

/* ---------- disegni: ogni animale sta in -60..60, m = umore ---------- */
const I='#10231f';
const eye=(x,y,r=11)=>`<g class="e"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle class="pu" cx="${x}" cy="${y+1}" r="${r*.5}" fill="${I}"/></g>`;
const ey=(d,y,r)=>eye(-d,y,r)+eye(d,y,r);
const mo=(y,w,m=1,c=I)=>`<path d="M${-w} ${y}Q0 ${y+(m>0?w:m<0?-w:0)} ${w} ${y}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
const P=(d,f)=>`<path d="${d}" fill="${f}"/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,X=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
const SP=Array.from({length:26},(_,i)=>{const a=Math.PI*(.86+i*1.28/25),r=i%2?44:61;return`${(Math.cos(a)*r).toFixed(1)} ${(Math.sin(a)*r+6).toFixed(1)}`}).join('L');
const A={
 polpo:m=>P('M-42 8C-52-64 52-64 42 8C44 26 62 30 58 50Q48 62 40 46Q34 64 20 50Q10 66 0 52Q-10 66-20 50Q-34 64-40 46Q-48 62-58 50C-62 30-44 26-42 8Z','#ff6f9f')+C(-27,-32,7,'#ff9dbf')+C(24,-38,5,'#ff9dbf')+ey(17,-8,13)+mo(16,11,m),
 talpa:m=>P('M-46 60C-54-30-32-52 0-52S54-30 46 60Z','#75607e')+P('M-20 60C-20 30 20 30 20 60Z','#9c84a6')+ey(18,-14,9)+`<g fill="none" stroke="#ffc933" stroke-width="5"><circle cx="-18" cy="-14" r="15"/><circle cx="18" cy="-14" r="15"/><path d="M-4-16h8"/></g>`+X(0,8,13,9,'#ff8fa6')+mo(23,9,m)+P('M-58 60q0-22 14-22t14 22zM30 60q0-22 14-22t14 22z','#ff8fa6'),
 gazza:m=>P('M-44 60C-46 10-44-54 0-54S46 10 44 60Z','#23283a')+P('M-28 60C-30 26-18 14 0 14S30 26 28 60Z','#fff')+P('M-10-54l-8-12 14 6 6-10 4 14z','#23283a')+ey(17,-18,12)+P(m<0?'M-13 2L0 16 13 2 0-5z':'M-15 0L0 20 15 0 0-6z','#ffc933')+P('M36 34l9-9 9 9-9 12z','#58d6ff'),
 grillo:m=>`<path d="M-14-34Q-20-62-44-60M14-34Q20-62 44-60" fill="none" stroke="#3f8f1f" stroke-width="5" stroke-linecap="round"/>`+P('M-40 2C-46-46 46-46 40 2C38 40 22 60 0 60S-38 40-40 2Z','#8fd63c')+P('M-24 36Q0 50 24 36Q16 60 0 60T-24 36Z','#b9ec6e')+ey(23,-8,17)+mo(22,12,m),
 capra:m=>P('M-16-30C-20-58-36-62-46-52C-34-52-32-40-30-26ZM16-30C20-58 36-62 46-52C34-52 32-40 30-26Z','#b98a4b')+P('M-30-18L-60-12Q-50 6-30 0ZM30-18L60-12Q50 6 30 0Z','#f3e3cf')+P('M-32-20C-32-42 32-42 32-20L24 34Q0 52-24 34Z','#fff')+P('M-10 40Q0 48 10 40L0 62Z','#d9c7ae')+X(0,24,17,12,'#ffd5c9')+ey(16,-12,10)+mo(27,8,m),
 pinguino:m=>P('M-44 60C-50-20-34-46 0-46S50-20 44 60Z','#23406b')+P('M0-18C-12-34-34-26-32-4C-30 16-34 40-28 60H28C34 40 30 16 32-4C34-26 12-34 0-18Z','#fff')+ey(15,-12,9)+P('M-11 4h22L0 18z','#ff9b2f')+(m<0?mo(30,7,-1):'')+P('M-26-42Q0-52 26-42L22-60H-22Z','#ff6f9f')+P('M-9-60h9l2 15h-9z','#fff'),
 pappagallo:m=>P('M-6-44Q-26-66-12-64Q-4-70 2-60Q16-70 14-46Z','#ffc933')+P('M-42 60C-46-24-28-48 0-48S46-24 42 60Z','#f0392b')+P('M-42 20Q-62 40-46 60H-30ZM42 20Q62 40 46 60H30Z','#2d7ff0')+X(-17,-12,16,17,'#fff')+X(17,-12,16,17,'#fff')+ey(16,-12,10)+P(m<0?'M-13 6Q0-6 13 6Q8 22 0 26Q-8 22-13 6Z':'M-15 4Q0-10 15 4Q12 26 0 34Q-12 26-15 4Z','#ffc933')+`<path d="M-10 11h20" stroke="#c98a00" stroke-width="3"/>`,
 pecora:m=>[[-30,-30],[0,-42],[30,-30],[-44,0],[44,0],[-40,30],[40,30],[-20,46],[20,46]].map(([x,y])=>C(x,y,20,'#fff')).join('')+P('M-28-16C-28-36 28-36 28-16L20 28Q0 44-20 28Z','#3b3440')+P('M-28-14l-22 8q8 12 24 4zM28-14l22 8q-8 12-24 4z','#3b3440')+C(0,-34,15,'#fff')+ey(12,-6,9)+mo(18,8,m,'#fff'),
 squalo:m=>P('M30-10l30-18-4 40z','#5d7f99')+P('M0-64C36-40 48 0 44 60H-44C-48 0-36-40 0-64Z','#7ba0bb')+P('M-30 60C-30 34 30 34 30 60Z','#e6f1f7')+ey(20,-16,9)+P('M-29-30l20 8M29-30l-20 8','none')+`<path d="M-31-29l19 7M31-29l-19 7" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`+P('M-27 10Q0 '+(m<0?4:20)+' 27 10L22 28Q0 38-22 28Z','#8d1f2f')+P('M-25 11l6 10 6-8 6 9 7-9 6 9 6-9 6 8 7-10Q0 '+(m<0?6:20)+'-25 11z','#fff'),
 elefante:m=>C(-40,-8,27,'#9b8fc4')+C(40,-8,27,'#9b8fc4')+C(-40,-8,16,'#d6b6dc')+C(40,-8,16,'#d6b6dc')+P('M-34-14C-34-60 34-60 34-14C36 30 30 60 30 60H-30C-30 60-36 30-34-14Z','#b3a8da')+ey(16,-14,10)+`<path d="M0 6C0 34 0 50 ${m<0?'-4 58':'22 46'}" fill="none" stroke="#9b8fc4" stroke-width="18" stroke-linecap="round"/>`+P('M-22 14q-2 18 6 22 2-12 4-20zM22 14q2 14-4 18','#fff'),
 riccio:m=>P('M'+SP+'L44 60H-44Z','#8a5a35')+P('M-34 60C-40-10-20-24 0-14C20-24 40-10 34 60Z','#ffdfb3')+ey(14,6,10)+C(0,22,8,I)+mo(36,9,m),
 robot:(m,c='#58d6ff')=>`<path d="M0-40v-16" stroke="${I}" stroke-width="5"/>`+C(0,-57,7,'#ffc933')+`<rect x="-46" y="-40" width="92" height="68" rx="20" fill="${c}"/><rect x="-34" y="-28" width="68" height="44" rx="14" fill="${I}"/><rect x="-28" y="34" width="56" height="26" rx="9" fill="${c}"/>`+ey(15,-11,9)+mo(6,8,m,'#fff')+P('M-56-18h10v24h-10zM46-18h10v24H46z','#ffc933'),
 orso:m=>C(-33,-36,16,'#8c5527')+C(33,-36,16,'#8c5527')+C(-33,-36,8,'#d99b63')+C(33,-36,8,'#d99b63')+P('M-46 60C-56-24-34-48 0-48S56-24 46 60Z','#a5662f')+X(0,18,23,18,'#f0cf9e')+ey(19,-12,10)+X(0,8,9,6,I)+mo(22,9,m),
 scimmia:m=>C(-45,-6,16,'#7b4a2d')+C(45,-6,16,'#7b4a2d')+C(-45,-6,9,'#f7c795')+C(45,-6,9,'#f7c795')+P('M-40 60C-50-24-34-52 0-52S50-24 40 60Z','#7b4a2d')+P('M0-26C-12-40-36-30-32-8C-30 4-30 14-24 24Q0 44 24 24C30 14 30 4 32-8C36-30 12-40 0-26Z','#f7c795')+ey(14,-10,10)+`<path d="M-4 7v3M4 7v3" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`+mo(18,13,m)+P('M-6-50q4-14 14-12-6 4-4 12z','#7b4a2d'),
 leone:m=>Array.from({length:13},(_,i)=>{const a=i*6.283/13;return C((Math.cos(a)*41).toFixed(1),(Math.sin(a)*41).toFixed(1),17,'#e2701c')}).join('')+C(0,0,39,'#ffc04d')+X(0,16,18,13,'#fff0cf')+ey(16,-9,10)+P('M-8 5h16L0 14z',I)+mo(20,9,m)+P('M-18-50l4-14 8 8 6-12 6 12 8-8 4 14z','#ffe14d'),
 gufo:m=>P('M-42-30L-38-58L-16-42H16L38-58L42-30C52 10 44 60 0 60S-52 10-42-30Z','#6d4bb3')+P('M-24 24C-24 4 24 4 24 24S14 58 0 58-24 44-24 24Z','#c9b5f0')+ey(19,-12,17)+`<g fill="none" stroke="#ffc933" stroke-width="5"><circle cx="-19" cy="-12" r="19"/><circle cx="19" cy="-12" r="19"/></g>`+P('M-7 0h14L0 14z','#ff9b2f')+P('M0-72L44-54L0-38L-44-54Z',I)+`<path d="M40-54v20" stroke="#ffc933" stroke-width="4"/>`};
const an=(k,m=1,c)=>`<svg viewBox="-64 -72 128 134" aria-hidden="true">${A[k](m,c)}</svg>`;
const ped=(c='#2d7ff0')=>`<svg class="ped" viewBox="-30 -42 60 70" aria-hidden="true">${pedG(c)}</svg>`;
function pedG(c='#2d7ff0'){return P('M-9-18C-26-14-32 0-24 4C-16 4-14 6-18 26H-3L0 14L3 26H18C14 6 16 4 24 4C32 0 26-14 9-18A14 14 0 1 0-9-18Z',c)+ey(5,-28,4)}
const star=on=>`<svg class="${on?'s':''}" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l4 9 9 1-7 6 2 10-8-5-8 5 2-10-7-6 9-1z" stroke-linejoin="round"/></svg>`;
const stars=n=>`<span class="sts" role="img" aria-label="${n} ${L('stelle su 3','stars out of 3')}">${[1,2,3].map(i=>star(i<=n)).join('')}</span>`;
const gem=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-12-4l6-8h12l6 8L0 13z','#37c5ff')+P('M-12-4h24L0 13z','#1497d6')+P('M-5-4L0 13 5-4z','#8be2ff')}</g>`;
/* icone delle caselle, 76x76 centrate */
const IC={
 palla:C(0,0,30,'#fff')+P('M0-12l12 9-5 14H-7l-5-14z',I)+P('M0-30l8 7-8 6-8-6zM29-8l-4 10-9-4 2-10zM-29-8l4 10 9-4-2-10zM17 24l-10 1-2-10 9-4zM-17 24l10 1 2-10-9-4z',I),
 pepe:P('M-20-16C10-34 34-4 22 30C14 4-4 8-22 4Q-32-8-20-16Z','#e8412f')+P('M-20-16q-4-12-14-12 4 8 4 18z','#12805a'),
 sacco:P('M-12-20C-40 0-36 32 0 32S40 0 12-20Z','#c98345')+P('M-16-32h32l-6 12H-10z','#e0a566')+gem(0,8,1.2),
 grillo:`<g transform="scale(.58)">${A.grillo(1)}</g>`,
 ponte:P('M-36 8h72v10h-72z','#8a4d22')+`<path d="M-20 8l12-14h-14zM20 8L8-6h14z" fill="#fff"/>`+C(-8,-12,8,'#fff')+C(8,-12,8,'#fff')+`<path d="M-4-26l4-10M4-26l8-8M-8-24l-8-6" stroke="#ffc933" stroke-width="5" stroke-linecap="round"/>`,
 gelato:P('M-16 0h32L0 36z','#e0a03a')+C(-9,-6,13,'#ff9dbf')+C(10,-6,13,'#fff')+C(0,-20,13,'#8fd63c'),
 masc:P('M-34-14Q0-26 34-14Q34 20 12 14Q0 2-12 14Q-34 20-34-14Z','#23283a')+X(-15,-2,8,6,'#fff')+X(15,-2,8,6,'#fff'),
 robot:`<g transform="scale(.56)">${A.robot(1)}</g>`,
 pesce:P('M-30 0Q-4-28 20 0Q-4 28-30 0Z','#ff9b2f')+P('M14 0l20-16v32z','#ff9b2f')+C(-14,-4,5,'#fff')+C(-14,-4,2.5,I),
 num:`<text y="13" text-anchor="middle" font-family="Lilita One" font-size="40" fill="#fff">50?</text>`,
 gemme:gem(-14,10,1.4)+gem(16,10,1.4)+gem(0,-14,1.4),
 stella:P('M0-34l10 20 22 4-16 16 4 22L0 18l-20 10 4-22-16-16 22-4z','#ffc933')};

/* ---------- la matrice e la regola di Nash ---------- */
const PD=[[[3,3],[0,5]],[[5,0],[1,1]]];
const SH=L('Condividi','Share'),GR=L('Arraffa','Grab');
/* il grillo: blu cambia riga, rosso cambia colonna, a turno, solo se ci guadagna */
function salti(p,r,c){const o=[[r,c,null]];let fermi=0;
 for(let t=0;fermi<2&&o.length<9;t++){const blu=t%2===0,now=p[r][c][blu?0:1];let best=now,nr=r,nc=c;
  if(blu)p.forEach((row,i)=>{if(row[c][0]>best){best=row[c][0];nr=i}});else p[r].forEach((x,i)=>{if(x[1]>best){best=x[1];nc=i}});
  if(best>now){fermi=0;r=nr;c=nc}else fermi++;
  o.push([r,c,blu,now,best])}
 return{o,fine:fermi<2?null:[r,c]}}
/* i caratteri del dilemma ripetuto: f(mie, sue) */
const last=a=>a[a.length-1];
const CAR={
 pecora:{n:L('Pecora','Sheep'),d:L('condivide sempre','always shares'),f:()=>'C'},
 squalo:{n:L('Squalo','Shark'),d:L('arraffa sempre','always grabs'),f:()=>'D'},
 pappagallo:{n:L('Pappagallo','Parrot'),d:L('parte bene, poi ti copia','starts nice, then copies you'),f:(a,b)=>b.length?last(b):'C'},
 elefante:{n:L('Elefante','Elephant'),d:L('è buono finché non arraffi: poi mai più','is nice until you grab: then never again'),f:(a,b)=>b.includes('D')?'D':'C'},
 riccio:{n:L('Riccio','Hedgehog'),d:L('parte arraffando, poi ti copia','starts by grabbing, then copies you'),f:(a,b)=>b.length?last(b):'D'}};
const PT={CC:[3,3],CD:[0,5],DC:[5,0],DD:[1,1]};
function sfida(f,g,n=10){const a=[],b=[];let x=0,y=0;for(let i=0;i<n;i++){const p=f(a,b),q=g(b,a),r=PT[p+q];a.push(p);b.push(q);x+=r[0];y+=r[1]}return[x,y]}
const robF=([a,c,d])=>(m,o)=>o.length?(last(o)==='C'?c:d):a;
function torneo(rob){const g=[...Object.entries(CAR).map(([k,v])=>[k,v.f]),['robot',robF(rob)]],t=Object.fromEntries(g.map(x=>[x[0],0])),gi=[];
 for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){const[x,y]=sfida(g[i][1],g[j][1]);t[g[i][0]]+=x;t[g[j][0]]+=y;gi.push({...t})}return{t,gi}}
/* gelatai: 21 bagnanti in fila, ognuno va dal carretto più vicino */
const vende=(a,b)=>{let x=0;for(let i=1;i<=21;i++){const d=Math.abs(i-a)-Math.abs(i-b);x+=d<0?1:d===0?.5:0}return x};
const rispondi=a=>{let best=-1,o=[];for(let b=1;b<=21;b++)if(b!==a){const v=vende(b,a);if(v>best){best=v;o=[b]}else if(v===best)o.push(b)}return pick(o)};
console.assert(String(salti(PD,0,0).fine)==='1,1'&&salti([[[0,1],[1,0]],[[1,0],[0,1]]],0,0).fine===null,'grillo');
console.assert(Math.max(...Object.values(torneo(['C','C','D']).t))===torneo(['C','C','D']).t.robot,'il pappagallo deve vincere il torneo');
console.assert([...Array(21)].every((_,i)=>{const a=i+1,b=rispondi(a);return(vende(a,b)>vende(b,a))===(a===11)}),'solo il centro vince');

/* ---------- motore delle partite ---------- */
let run=0,G;
const wait=ms=>{const r=run;return new Promise(ok=>setTimeout(()=>{if(r===run)ok()},ms))};
const msg=h=>{$('#msg').innerHTML=h;if(S.leg)leggi($('#msg').textContent)};
const leggi=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=L('it-IT','en-GB');speechSynthesis.speak(u)}catch(e){}};
let kb=false;addEventListener('keydown',()=>kb=true);addEventListener('pointerdown',()=>kb=false);
function lega(els,ok,val){const r=run;els.forEach((b,i)=>{const f=()=>{if(r!==run||b.dataset.x)return;els.forEach(e=>{e.dataset.x=1;if('disabled'in e)e.disabled=true});tic();ok(val?val(b,i):i)};b.onclick=f;if(!('disabled'in b))b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});if(kb&&els[0])els[0].focus()}
/* bs: [testo, classe, spento] */
const scegli=bs=>new Promise(ok=>{$('#ctl').innerHTML=bs.map(([t,c=''])=>`<button type="button" class="btn ${c}">${t}</button>`).join('');const els=$$('#ctl button').filter((b,i)=>{b.disabled=!!bs[i][2];return!bs[i][2]});lega(els,ok,b=>$$('#ctl button').indexOf(b))});
const vai=t=>scegli([[t||L('Avanti','Next'),'f']]);
const pulisci=()=>$('#ctl').innerHTML='';
const sc=h=>$('#sc').innerHTML=h;
const svg=h=>sc(`<svg viewBox="0 0 640 400" role="group" aria-label="${G.t}">${h}</svg>`);
const mv=(id,x,y,s=1,r=0)=>{const e=typeof id==='string'?$(id):id;if(e)e.style.transform=`translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`};
const g=(id,x,y,s,h,c='')=>`<g id="${id}" class="m ${c}" style="transform:translate(${x}px,${y}px) scale(${s})">${h}</g>`;
const tx=(x,y,z,t,f=I,a='middle',id='')=>`<text ${id&&`id="${id}"`} class="tx" x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" style="fill:${f}">${t}</text>`;
const umore=(id,k,m)=>{const e=$(id);if(e)e.innerHTML=A[k](m)};
const fumo=(x,y,w,t)=>`<g id="fu"><path d="M${x} ${y+26}l-14 24 30-18z" fill="#fff"/><rect x="${x-w/2}" y="${y-30}" width="${w}" height="60" rx="26" fill="#fff"/>${tx(x,y+9,26,t)}</g>`;
const pips=(n,es=[])=>$('#pip').innerHTML=Array.from({length:n},(_,i)=>`<li class="${es[i]===undefined?(i===es.length?'cur':''):es[i]?'ok':'no'}">${es[i]===undefined?'':es[i]?'✓':'×'}</li>`).join('');

/* ---------- 1. il polpo ---------- */
function polpoPensa(h){if(h.length<2)return[rnd(3),0];const c=[0,0,0],k=last(h);for(let i=1;i<h.length;i++)if(h[i-1]===k)c[h[i]]+=2;if(h.length>3)for(let i=2;i<h.length;i++)if(h[i-1]===k&&h[i-2]===h[h.length-2])c[h[i]]+=2;h.forEach(x=>c[x]+=.4);const m=Math.max(...c),o=[0,1,2].filter(i=>c[i]===m);return[pick(o),m>2?1:0]}
async function rigori(){
 const N=10,DX=[-165,0,165],DN=[L('a sinistra','left'),L('al centro','in the centre'),L('a destra','right')],AR=['◀','▲','▶'];let h=[],es=[],sb=2;
 svg(`<path d="M0 0h640v400H0z" fill="#133d7a"/><path d="M0 0h640v130H0z" fill="#1d5099"/>${Array.from({length:44},(_,i)=>C(8+i*14.8,70+(i*37)%48,8,['#ff6f9f','#ffc933','#58d6ff','#fff','#8fd63c'][i%5])).join('')}<path d="M0 250h640v150H0z" fill="#2f9e4d"/><path d="M0 250h640v24H0z" fill="#3cb55d"/><path d="M72 268V92h496v176" fill="#0b2a55" fill-opacity=".5" stroke="#fff" stroke-width="13" stroke-linejoin="round"/><path d="M80 120h480M80 150h480M80 180h480M80 210h480M80 240h480M110 98v168M150 98v168M190 98v168M230 98v168M270 98v168M310 98v168M350 98v168M390 98v168M430 98v168M470 98v168M510 98v168" stroke="#ffffff55" stroke-width="2"/>`
 +g('po',320,205,1.05,A.polpo(1))+[0,1,2].map(i=>`<rect class="hit" tabindex="0" role="button" aria-label="${L('Tira','Shoot')} ${DN[i]}" x="${82+i*160}" y="100" width="156" height="164" rx="16"/>`).join('')+g('pa',320,352,.95,IC.palla)+'<g id="nu"></g>');
 const giu=()=>{mv('#po',320,205,1.05);mv('#pa',320,352,.95);$('#nu').innerHTML=''};
 msg(L('Tocca la porta per tirare. Il polpo <b>studia le tue abitudini</b>: segna più gol che puoi.','Tap the goal to shoot. The octopus <b>studies your habits</b>: score as many goals as you can.'));
 for(let i=0;i<N;i++){pips(N,es);let[d,sa]=polpoPensa(h),t;
  for(;;){t=await new Promise(ok=>{$$('.hit').forEach(e=>delete e.dataset.x);$('#ctl').innerHTML=`<button type="button" class="btn">${L('Tira il dado','Roll the die')}</button><button type="button" class="btn w" ${sb?'':'disabled'}>${L('Sbircia','Peek')} (${sb})</button>`;const b=$$('#ctl button');lega([...$$('.hit'),...b],ok)});
   if(t!==4)break;if(!sb)continue;sb--;$('#nu').innerHTML=fumo(320,92,150,`${AR[d]} ${L('qui!','here!')}`);msg(L(`Gli hai letto nel pensiero: si butta <b>${DN[d]}</b>.`,`You read his mind: he is going <b>${DN[d]}</b>.`))}
  const dado=t===3;if(dado)t=rnd(3);
  mv('#po',320+DX[d],205,1.05,[-14,0,14][d]);mv('#pa',320+DX[t],190,.6,400);beep(180,.08,'square',.08);await wait(480);
  const gol=d!==t;es.push(gol);h.push(t);umore('#po','polpo',gol?-1:1);pips(N,es);
  if(gol){yay();$('#po').classList.remove('jmp')}else{nope();mv('#pa',320+DX[t],262,.8)}
  const dd=dado?L(`Il dado dice ${DN[t]}. `,`The die says ${DN[t]}. `):'';
  msg(dd+(gol?pick(L(['<b>Gol!</b> Non se lo aspettava.','<b>Gol!</b> Otto braccia e nemmeno una lì.','<b>Gol!</b> Il polpo controlla gli appunti.'],['<b>Goal!</b> He did not expect that.','<b>Goal!</b> Eight arms and not one there.','<b>Goal!</b> The octopus checks his notes.'])):sa&&h.length>2?L(`<b>Parato!</b> «Dopo ${DN[h[h.length-2]].replace(/^(a|al) /,'')} tiri spesso ${DN[t]}. L’ho scritto.»`,`<b>Saved!</b> “After ${DN[h[h.length-2]].replace('in the ','')} you often shoot ${DN[t]}. I wrote it down.”`):L('<b>Parato!</b> Stavolta ha avuto fortuna.','<b>Saved!</b> He got lucky this time.')));
  await wait(1250);umore('#po','polpo',1);giu()}
 const n=es.filter(Boolean).length;fine(n>7?3:n>5?2:1,L(`Gol: ${n} su ${N}.`,`Goals: ${n} out of ${N}.`));
}

/* ---------- 2. la talpa ---------- */
async function caramelle(){
 let perse=0;const COL=['#ff6f9f','#ffc933','#58d6ff','#8fd63c','#b98cff'];
 const xy=i=>[70+(i%8)*56,i<8?235:315];
 for(const N of[7,16]){for(;;){
  let n=N;pips(2,N===7?[]:[true]);
  svg(`<path d="M0 0h640v400H0z" fill="#f7b267"/><path d="M0 170h640v230H0z" fill="#a3542b"/><path d="M0 170h640v16H0z" fill="#c87541"/><path d="M28 196h480v164H28z" fill="#7c3a17" opacity=".45"/>`+g('ta',560,150,1.25,A.talpa(1))+`<g id="tr"></g>`+Array.from({length:N},(_,i)=>{const[x,y]=xy(i);return g('c'+i,x,y,.62,i===0?IC.pepe:P('M-34-14l12 8v12l-12 8zM34-14l-12 8v12l12 8z',COL[i%5])+C(0,0,24,COL[i%5])+`<path d="M-12-8q8-12 20-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`)}).join('')+g('io',60,120,1.5,pedG()));
  const trap=()=>$('#tr').innerHTML=[1,5,9,13].filter(x=>x<=N&&x<=1+4*perse).map(x=>{const[a,b]=xy(x-1);return`<circle cx="${a}" cy="${b}" r="30" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="9 7"/>`}).join('');
  if(perse)trap();
  msg(perse>2?L('Ti aiuto: il tasto <b>giallo</b> lascia alla talpa una casella cerchiata.','Here is some help: the <b>yellow</b> button leaves the mole with a circled sweet.'):perse?L('Ragiona dalla fine: lascia alla talpa una casella <b>cerchiata</b> come ultima, e non potrà più salvarsi.','Think from the end: leave the mole with a <b>circled</b> sweet as her last one, and she cannot escape.'):N===7?L('A turno si prendono 1, 2 o 3 caramelle. Chi resta col <b>peperoncino</b> perde. Comincia tu.','Take turns: 1, 2 or 3 sweets. Whoever is left with the <b>hot pepper</b> loses. You start.'):L('Rivincita con sedici. Adesso la talpa <b>non sbaglia più</b>.','Rematch with sixteen. Now the mole <b>makes no mistakes</b>.'));
  const via=async(k,x,y)=>{for(let j=0;j<k;j++){n--;mv('#c'+n,x,y,0);beep(500+n*25,.07);await wait(190)}};
  let vinto;
  for(;;){const k=1+await scegli([1,2,3].map(q=>[q,perse>2&&q===(n-1)%4?'':'b',q>n]));pulisci();await via(k,60,120);if(!n){vinto=false;break}
   if(n===1){vinto=true;umore('#ta','talpa',-1);msg(L('Alla talpa resta solo il peperoncino…','The mole has only the pepper left…'));await wait(900);await via(1,560,150);break}
   msg(L('La talpa pensa…','The mole is thinking…'));await wait(700);const ot=(n-1)%4,t=ot||Math.min(1+rnd(3),n-1);await via(N===7&&perse<1&&n>5&&Math.random()<.3?1:t,560,150);
   if(!n){vinto=true;break}
   msg(L(`La talpa ne ha prese ${t}. Ne restano <b>${n}</b>: quante ne prendi?`,`The mole took ${t}. <b>${n}</b> left: how many do you take?`).replace(/ne ha prese 1\b/,'ne ha presa 1'));
   if(n===1)msg(L('Ti resta solo il peperoncino. Ahi!','Only the pepper is left for you. Ouch!'))}
  if(vinto){yay();$('#ta').classList.add('sh');msg(L('Brucia! <b>Hai vinto tu</b>.','It burns! <b>You win</b>.'));await wait(400);await vai(N===7?L('Rivincita','Rematch'):undefined);break}
  perse++;nope();$('#io').classList.add('sh');msg(L('<b>Peperoncino a te!</b> Riprova: ti segno le caselle trappola.','<b>The pepper is yours!</b> Try again: I will mark the trap sweets.'));if(perse<4)await vai(L('Riprovo','Try again'));else if(await scegli([[L('Riprovo','Try again')],[L('Vado avanti','Move on'),'w']]))return fine(1,L('La talpa ti aspetta per la rivincita.','The mole is waiting for a rematch.'))}}
 fine(perse>2?1:perse?2:3,perse?L('Hai battuto la talpa.','You beat the mole.'):L('Battuta al primo colpo!','Beaten at the first try!'));
}

/* ---------- matrice in pagina ---------- */
function matrice(p,ri,co,o={}){return`<div class="mx" style="--n:${co.length}"><span class="o"></span>${co.map(x=>`<span>${x}</span>`).join('')}${p.map((row,r)=>`<span class="r">${ri[r]}</span>`+row.map(([a,b],c)=>`<button type="button" data-k="${r},${c}" class="${o.off&&o.off(r,c)?'off':''}" ${o.off&&o.off(r,c)?'disabled':''} aria-label="${ri[r]} / ${co[c]}: ${a}, ${b}"><i class="a" style="font-style:normal">${a}</i><i class="z" style="font-style:normal">${b}</i></button>`).join('')).join('')}</div>`}
const tocca=()=>new Promise(ok=>lega($$('.mx button:not(:disabled)'),ok,b=>b.dataset.k));
const sblocca=()=>$$('.mx button').forEach(b=>{if(!b.classList.contains('off'))b.disabled=false;delete b.dataset.x});

/* ---------- 3. la gazza ---------- */
async function sacchetti(){
 const chi=mix(['talpa','capra','orso','scimmia','pinguino']),fa=mix([0,0,1,1,1]);let io=0,lui=0,es=[];
 const sacco=(p,c)=>P('M-14-24C-46 0-42 36 0 36S46 0 14-24Z',c)+P('M-19-38h38l-8 14H-11z',c)+`<path d="M-14-24h28" stroke="#fff" stroke-width="5"/>`+(p?gem(0,8,1.5):'');
 for(let i=0;i<5;i++){pips(5,es);
  svg(`<path d="M0 0h640v400H0z" fill="#3a2a66"/>${[0,1,2,3,4,5,6,7].map(k=>P(`M${k*80} 0h80v44q-40 34-80 0z`,k%2?'#fff':'#e8412f')).join('')}<path d="M0 300h640v100H0z" fill="#7c3a17"/><path d="M0 300h640v16H0z" fill="#a65424"/>`+g('al',500,215,1.6,A[chi[i]](1)+P('M-34-22Q0-34 34-22Q34 6 14 2Q0-8-14 2Q-34 6-34-22Z','#17111f')+ey(16,-11,7))+g('io',130,215,2.5,pedG())+g('s1',130,345,1,sacco(0,'#2d7ff0'))+g('s2',500,345,1,sacco(0,'#e8412f'))+tx(40,96,30,io,'#fff','start')+gem(96,86,1.1)+'<g id="ou"></g>');
  msg(i?L('Arriva un altro mascherato. Non vi rivedrete <b>mai più</b>.','Another masked player. You will <b>never</b> meet again.'):L('Vi scambiate un sacchetto <b>chiuso</b>. Pieno: regali all’altro 3 gemme. Vuoto: te le tieni tu.','You swap a <b>closed</b> bag. Full: you give away gems. Empty: you keep them.'));
  const t=await scegli([[L('Sacchetto pieno','Full bag'),'b'],[L('Sacchetto vuoto','Empty bag'),'r']]);pulisci();
  mv('#s1',500,345);mv('#s2',130,345);await wait(800);const l=fa[i],[a,b]=PD[t][l];io+=a;lui+=b;
  $('#s1').innerHTML=sacco(!t,'#2d7ff0');$('#s2').innerHTML=sacco(!l,'#e8412f');
  $('#ou').innerHTML=tx(130,150,52,'+'+a,'#8be2ff')+tx(500,118,52,'+'+b,'#ffb1a6');a>=3?yay():nope();es.push(a>0);pips(5,es);
  msg([[L('Pieni tutti e due: <b>3 a testa</b>.','Both full: <b>3 each</b>.'),L('Il suo era <b>vuoto</b>! Tu 0, lui 5.','His was <b>empty</b>! You 0, him 5.')],[L('Lui si è fidato e tu no: <b>5 a te</b>, 0 a lui.','He trusted you, you did not: <b>5 for you</b>, 0 for him.'),L('Vuoti tutti e due: <b>1 a testa</b>. Che affarone.','Both empty: <b>1 each</b>. What a bargain.')]][t][l]);await vai(i<4?L('Il prossimo','Next one'):undefined)}
 let err=0;const M=[L('Pieno','Full'),L('Vuoto','Empty')];pips(3,[]);const ok=[];
 for(const c of[0,1]){sc(matrice(PD,M,M,{off:(r,k)=>k!==c}));
  for(;;){msg((c?L('E se l’altro lo dà <b>vuoto</b>?','And if the other gives an <b>empty</b> one?'):L(`Hai ${io} gemme. Ora pensaci: se l’altro lo dà <b>pieno</b>, dove prendi di più?`,`You have ${io} gems. Now think: if the other gives a <b>full</b> one, where do you get more?`))+' '+L('Tocca la casella col <b>blu</b> più alto.','Tap the cell with the higher <b>blue</b> number.'));pulisci();const k=await tocca();if(k==='1,'+c)break;err++;nope();sblocca();$('#sc .mx').classList.add('sh')}
  yay();ok.push(true);pips(3,ok);$(`[data-k="1,${c}"]`).classList.add('sel');await wait(800)}
 sc(matrice(PD,M,M));
 for(;;){msg(L('Vuoto conviene sempre, e anche l’altro lo sa. Allora <b>dove finite</b>? Tocca la casella.','Empty always pays, and the other knows it too. So <b>where do you end up</b>? Tap the cell.'));const k=await tocca();if(k==='1,1')break;err++;nope();sblocca()}
 $('[data-k="1,1"]').classList.add('eq');yay();pips(3,[1,1,1]);msg(L('Uno a testa. Eppure <b>tre e tre</b> era meglio per tutti e due! Ragionando da soli, ci perdete insieme.','One each. And yet <b>three and three</b> was better for both! Thinking alone, you lose together.'));await vai();
 fine(err>2?1:err?2:3,L(`Hai portato a casa ${io} gemme.`,`You took home ${io} gems.`));
}

/* ---------- 4. il grillo ---------- */
const TAV=[
 {t:L('I sacchetti di prima','The bags again'),r:[L('Pieno','Full'),L('Vuoto','Empty')],c:[L('Pieno','Full'),L('Vuoto','Empty')],p:PD,s:[0,0]},
 {t:L('Pizza o sushi? Da soli non vale','Pizza or sushi? Alone is no fun'),r:['Pizza','Sushi'],c:['Pizza','Sushi'],p:[[[3,2],[0,0]],[[0,0],[2,3]]],s:[0,1]},
 {t:L('Caccia: il cervo si prende solo in due','Hunting: it takes two to catch a stag'),r:[L('Cervo','Stag'),L('Lepre','Hare')],c:[L('Cervo','Stag'),L('Lepre','Hare')],p:[[[4,4],[0,2]],[[2,0],[2,2]]],s:[0,0]},
 {t:L('Due bici, un sentiero stretto','Two bikes, one narrow path'),r:[L('Frena','Brake'),L('Dritto','Go')],c:[L('Frena','Brake'),L('Dritto','Go')],p:[[[2,2],[1,3]],[[3,1],[0,0]]],s:[1,1]},
 {t:L('Il rigore: tu contro il polpo','The penalty: you against the octopus'),r:[L('Tiro a sinistra','Shoot left'),L('Tiro a destra','Shoot right')],c:[L('Para a sinistra','Dive left'),L('Para a destra','Dive right')],p:[[[0,1],[1,0]],[[1,0],[0,1]]],s:[0,0]},
 {t:L('Due gelatai in spiaggia','Two ice cream carts on a beach'),r:[L('Sinistra','Left'),L('Centro','Centre'),L('Destra','Right')],c:[L('Sinistra','Left'),L('Centro','Centre'),L('Destra','Right')],p:[[[3,3],[2,4],[3,3]],[[4,2],[3,3],[4,2]],[[3,3],[2,4],[3,3]]],s:[0,2]}];
async function grillo(){
 let es=[];
 for(let i=0;i<TAV.length;i++){const q=TAV[i],s=salti(q.p,...q.s);pips(TAV.length,es);sc(matrice(q.p,q.r,q.c));$('.mx').insertAdjacentHTML('beforeend',`<div class="gr">${an('grillo')}</div>`);
  const va=(r,c)=>{const b=$(`[data-k="${r},${c}"]`),w=$('.mx .gr');if(b)w.style.transform=`translate(${b.offsetLeft+b.offsetWidth/2}px,${b.offsetTop+b.offsetHeight/2}px)`};va(...q.s);
  msg(`<b>${q.t}.</b> `+(i?L('Dove si ferma il grillo?','Where does the cricket stop?'):L('Il grillo salta per <b>blu</b> (su e giù) poi per <b>rosso</b> (di lato), solo se quel numero cresce. Dove si ferma?','The cricket jumps for <b>blue</b> (up, down) then for <b>red</b> (sideways), only if that number grows. Where does it stop?')));
  const k=await new Promise(ok=>{$('#ctl').innerHTML=`<button type="button" class="btn w f" data-k="mai">${L('Non si ferma mai','It never stops')}</button>`;lega([...$$('.mx button'),...$$('#ctl button')],ok,b=>b.dataset.k)});
  pulisci();if(k!=='mai')$(`[data-k="${k}"]`).classList.add('sel');
  for(const[r,c,blu,da,a]of s.o.slice(1)){const no=da===a;msg((blu?L('Blu','Blue'):L('Rosso','Red'))+': '+(no?L(`ha ${da}, cambiando non migliora. <b>Fermo.</b>`,`has ${da}, moving does not help. <b>Stays.</b>`):L(`da ${da} a ${a}. <b>Salta!</b>`,`from ${da} to ${a}. <b>Jump!</b>`)));if(!no){va(r,c);beep(620,.09)}await wait(s.fine?950:520)}
  const giu=s.fine?k===String(s.fine):k==='mai';es.push(giu);pips(TAV.length,es);giu?yay():nope();
  if(s.fine)$(`[data-k="${s.fine}"]`).classList.add('eq');
  msg((giu?L('<b>Giusto!</b> ','<b>Right!</b> '):L('<b>Quasi.</b> ','<b>Not quite.</b> '))+(s.fine?(String(s.fine)===String(q.s)?L('Era già al posto giusto: lì nessuno vuole muoversi.','It was already in the right place: nobody wants to move from there.'):L('Lì nessuno dei due, da solo, vuole più muoversi.','There, neither of them wants to move alone.')):L('Gira in tondo per sempre. Qui l’unica è scegliere a caso, come coi rigori.','It goes round forever. Here the only way is to choose at random, as with penalties.')));
  await vai()}
 const n=es.filter(Boolean).length;fine(n>4?3:n>2?2:1,L(`Previsioni giuste: ${n} su 6.`,`Right guesses: ${n} out of 6.`));
}

/* ---------- 5. le caprette ---------- */
async function capre(){
 const N=6;let tot=0,es=[];const benda=P('M-36-22h72v18h-72z','#e8412f')+P('M34-20l22-8-6 12 8 10z','#e8412f');
 for(let i=0;i<N;i++){pips(N,es);const lei=i===5,q=Math.random()<.22?2:.5+Math.random()*.45;
  svg(`<path d="M0 0h640v400H0z" fill="#8fdcff"/>${C(540,70,36,'#ffe06b')}<path d="M0 330h640v70H0z" fill="#1c8fd1"/><path d="M0 330q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="#49b4ee"/><path d="M0 262h96l-22 138H0zM640 262h-96l22 138h74z" fill="#8a5a35"/><path d="M0 250h104v16H0zM536 250h104v16H536z" fill="#4fae3c"/><path d="M92 252h456v20H92z" fill="#b5713a"/><path d="M92 266h456v6H92z" fill="#8a4d22"/>`+g('k1',60,196,1,A.capra(1)+P('M-24 36h48v10h-48z','#2d7ff0')+'<g id="be1"></g>','lin')+g('k2',580,196,1,A.capra(1)+P('M-24 36h48v10h-48z','#e8412f')+`<g id="be2">${lei?benda:''}</g>`,'lin')+'<g id="ou"></g>'+tx(320,52,34,tot+' '+L('punti','points'),I,'middle'));
  msg(i===0?L('Due capre, un tronco solo. Più resisti, più punti fai. Ma se <b>nessuna salta via</b>, finite in acqua.','Two goats, one log. The longer you hold, the more you score. But if <b>nobody jumps off</b>, you both get wet.'):i===3?L('Trucco nuovo: con la <b>benda</b> non puoi più fermarti, e l’altra capra lo vede.','New trick: with the <b>blindfold</b> you cannot stop any more, and the other goat can see it.'):lei?L('Ahia: stavolta la benda <b>se l’è messa lei</b>. Non si fermerà.','Uh-oh: this time <b>she</b> is wearing the blindfold. She will not stop.'):L('Di nuovo sul tronco. Chi cede?','Back on the log. Who gives way?'));
  const b=await scegli([[L('Via!','Go!'),i<3?'f':''],...(i<3?[]:[[L('Via con la benda','Go blindfolded'),'r']])]);if(b)$('#be1').innerHTML=benda;
  const qs=lei?2:b?.42:q;let mio=b?9:null;
  $('#ctl').innerHTML=`<button type="button" class="btn b f" ${b?'disabled':''}>${b?L('Non puoi più fermarti!','You cannot stop now!'):L('SALTA VIA!','JUMP OFF!')}</button>`;const r=run;
  const u=await new Promise(ok=>{const t0=performance.now(),D=3000;let f=0,c=0;if(!b){$('#ctl button').onpointerdown=$('#ctl button').onclick=()=>{if(mio===null)mio=c};if(kb)$('#ctl button').focus()}
   const a=t=>{if(r!==run)return;c=(t-t0)/D;const s=Math.abs(Math.sin(c*26))*9;mv('#k1',60+222*Math.min(c,1),196-s,1);mv('#k2',580-222*Math.min(c,1),196-s,1);if(Math.floor(c*13)>f){f++;beep(150+c*220,.05,'square',.05)}
    if(mio!==null&&mio<9&&mio<=c)return ok(['io',c]);if(qs<=c)return ok(['lei',c]);if(c>=1)return ok(['boom',1]);requestAnimationFrame(a)};requestAnimationFrame(a)});
  pulisci();let pt=0;$('#k1').classList.remove('lin');$('#k2').classList.remove('lin');await wait(30);
  if(u[0]==='io'){pt=u[1]<.5?1:u[1]<.8?2:3;mv('#k1',100,352,.8,-40);beep(300,.3,'sine');msg(L(`Sei saltata via: <b>${pt} ${pt>1?'punti':'punto'}</b>. ${pt<3?'Potevi rischiare di più?':'All’ultimo istante!'}`,`You jumped off: <b>${pt} point${pt>1?'s':''}</b>. ${pt<3?'Could you have held on longer?':'At the very last moment!'}`))}
  else if(u[0]==='lei'){pt=5;mv('#k2',540,352,.8,40);mv('#k1',580,196);yay();msg(b?L('Ha visto la benda ed è <b>scappata subito</b>: 5 punti! Toglierti una scelta ti ha reso più forte.','She saw the blindfold and <b>ran at once</b>: 5 points! Giving up a choice made you stronger.'):L('Ha ceduto lei: passi tu. <b>5 punti!</b>','She gave way: you pass. <b>5 points!</b>'))}
  else{mv('#k1',270,366,.9,-100);mv('#k2',370,366,.9,100);nope();$('#ou').innerHTML=tx(320,190,64,'SPLASH!','#fff');msg(b&&lei?L('Due bende, zero freni: <b>splash!</b> Il trucco funziona solo se lo fai per primo.','Two blindfolds, no brakes: <b>splash!</b> The trick only works if you do it first.'):L('<b>Splash!</b> Zero punti per tutte e due.','<b>Splash!</b> Zero points for both.'))}
  tot+=pt;es.push(pt>0);pips(N,es);await vai()}
 fine(tot>16?3:tot>10?2:1,L(`${tot} punti in sei passaggi.`,`${tot} points in six crossings.`));
}

/* ---------- 6. i gelatai ---------- */
async function gelatai(){
 let a=null,b=4,es=[];const x=i=>26+i*26.7,cart=c=>P('M-30-8h60l-6 34h-48z',c)+P('M-38-44Q0-72 38-44z',c)+P('M-13-56l-4 12h34l-4-12Q0-64-13-56Z','#fff')+`<path d="M0-46v38" stroke="${I}" stroke-width="4"/>`+C(-16,30,8,I)+C(16,30,8,I);
 svg(`<path d="M0 0h640v400H0z" fill="#7ad7ff"/>${C(90,66,34,'#ffe06b')}<path d="M0 118h640v80H0z" fill="#1c9fd6"/><path d="M0 118h640v10H0z" fill="#57c4ee"/><path d="M0 186h640v214H0z" fill="#ffdf9b"/><path d="M0 186h640v12H0z" fill="#fff2c9"/>`+g('cb',x(b),266,.9,cart('#ff6f9f'))+g('pg',x(b),214,.5,A.pinguino(1))+g('ca',-60,266,.9,cart('#2d7ff0'))+g('io',-60,226,.8,pedG())+Array.from({length:21},(_,i)=>g('b'+i,x(i+1),356,1,`<circle r="11" cy="-12" fill="${['#f7c795','#a5662f','#ffd5c9','#7b4a2d'][i%4]}"/><path d="M-11 18Q-11 0 0 0T11 18Z" fill="#bba66f"/>`)).join('')+Array.from({length:21},(_,i)=>`<rect class="hit" tabindex="0" role="button" aria-label="${L('Posto','Spot')} ${i+1}" x="${x(i+1)-13.3}" y="200" width="26.6" height="190"/>`).join('')+'<g id="ou"></g>');
 for(let d=0;d<5;d++){pips(5,es);const pe=es.filter(e=>!e).length;
  msg(d===0?L('21 bagnanti, ognuno va dal carretto <b>più vicino</b>. Tocca la sabbia per mettere il tuo. Poi si sposta il pinguino.','21 swimmers, each goes to the <b>nearest</b> cart. Tap the sand to place yours. Then the penguin moves.'):pe>1&&!last(es)?L('Indizio: lui si mette sempre dalla parte con <b>più sabbia libera</b>. Dove gliene lasci meno?','Hint: he always goes to the side with <b>more free sand</b>. Where do you leave him the least?'):L('Nuovo giorno: dove ti metti?','New day: where do you go?'));
  pulisci();$$('.hit').forEach(e=>delete e.dataset.x);a=1+await new Promise(ok=>lega($$('.hit'),ok));$('#ou').innerHTML='';
  mv('#ca',x(a),266,.9);mv('#io',x(a),222,.8);msg(L('Il pinguino studia la spiaggia…','The penguin studies the beach…'));await wait(850);b=rispondi(a);mv('#cb',x(b),266,.9);mv('#pg',x(b),214,.5);beep(330,.1);await wait(650);
  for(let i=1;i<=21;i++){const v=Math.abs(i-a)-Math.abs(i-b);$('#b'+(i-1)+' path').setAttribute('fill',v<0?'#2d7ff0':v>0?'#e8412f':'#bba66f')}
  const me=vende(a,b),lu=21-me;$('#ou').innerHTML=`<rect x="180" y="28" width="280" height="70" rx="24" fill="#fff4dc"/>`+tx(262,78,46,me,'#1a56ad')+tx(320,74,30,'–')+tx(378,78,46,lu,'#c22c1c');
  const w=me>lu;es.push(w);pips(5,es);w?yay():nope();umore('#pg','pinguino',w?-1:1);
  msg(w?L(`<b>${me} a ${lu}!</b> Dal centro non ti può rubare più di metà spiaggia.`,`<b>${me} to ${lu}!</b> From the centre he cannot take more than half the beach.`):L(`${me} a ${lu} per lui. Si è piazzato accanto a te, dalla parte più larga.`,`${me} to ${lu} for him. He parked next to you, on the wider side.`));await vai(d<4?L('Domani','Tomorrow'):undefined);umore('#pg','pinguino',1)}
 const n=es.filter(Boolean).length;fine(n>2?3:n?2:1,L(`Giornate vinte: ${n} su 5.`,`Days won: ${n} out of 5.`));
}

/* ---------- 7. il pappagallo: chi si nasconde? ---------- */
const coer=(k,io,lui)=>{for(let i=0;i<io.length;i++)if(CAR[k].f(lui.slice(0,i),io.slice(0,i))!==lui[i])return i;return-1};
async function maschere(){
 const K=Object.keys(CAR),casi=['pappagallo',...mix(K.filter(k=>k!=='pappagallo')).slice(0,3)],ord=mix(casi);let err=0,es=[];
 for(const k of ord){const io=[],lui=[];pips(4,es);
  const dis=(sv)=>svg(`<path d="M0 0h640v400H0z" fill="#5a1f4f"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>P(`M${i*64} 0h64v${250+(i%2)*8}h-64z`,i%2?'#7d2b6d':'#6a245c')).join('')}${C(440,150,122,'#ffe9a6')}<path d="M0 262h640v138H0z" fill="#0e7a5a"/><path d="M0 262h640v12H0z" fill="#a65424"/>`+(sv?g('al',440,170,1.55,A[k](1),'jmp'):`<g class="sil">${g('al',440,170,1.55,A.robot(1).replace(/<rect[^>]*fill="#58d6ff"\/>/g,'')+P('M-50 62C-56-40-30-58 0-58S56-40 50 62Z',I)+ey(17,-10,11))}</g>`+tx(440,236,54,'?','#ffc933'))+g('io',150,206,2,pedG())+'<g id="ou"></g>'+io.map((m,i)=>`<g transform="translate(${74+i*84} 0)">${`<rect y="292" width="70" height="36" rx="11" fill="${m==='C'?'#8fd63c':'#e8412f'}"/><rect y="344" width="70" height="36" rx="11" fill="${lui[i]==='C'?'#8fd63c':'#e8412f'}"/>`+tx(35,317,19,m==='C'?L('dà','gives'):L('arraffa','grabs'))+tx(35,369,19,lui[i]==='C'?L('dà','gives'):L('arraffa','grabs'))}</g>`).join('')+(io.length?tx(64,319,20,L('Tu','You'),'#fff','end')+tx(64,370,20,'?','#ffc933','end'):''));
  dis();msg(es.length?L('Un’altra sagoma. Mettila alla prova, poi di’ chi è.','Another shadow. Test it, then say who it is.'):L('Stesse gemme, ma ora giocate <b>tante volte di fila</b>. Chi si nasconde? Provalo, poi tocca il colpevole.','Same gems, but now you play <b>many times in a row</b>. Who is hiding? Test them, then tap the culprit.'));
  for(;;){const pieno=io.length>5;
   const s=await new Promise(ok=>{$('#ctl').innerHTML=`<button type="button" class="btn b" ${pieno?'disabled':''}>${SH}</button><button type="button" class="btn r" ${pieno?'disabled':''}>${GR}</button><div class="sos">${K.map(q=>`<button type="button" title="${CAR[q].d}">${an(q)}${CAR[q].n}</button>`).join('')}</div><ul class="car">${K.map(q=>`<li><b>${CAR[q].n}</b> ${CAR[q].d}</li>`).join('')}</ul>`;lega($$('#ctl button').filter(b=>!b.disabled),ok,b=>$$('#ctl button').indexOf(b))});
   if(s<2){const r=CAR[k].f(lui,io);io.push(s?'D':'C');lui.push(r);dis();beep(r==='C'?587:220,.12);msg(r==='C'?L('La sagoma <b>condivide</b>.','The shadow <b>shares</b>.'):L('La sagoma <b>arraffa</b>.','The shadow <b>grabs</b>.'));continue}
   const q=K[s-2],pos=K.filter(z=>coer(z,io,lui)<0);
   if(q===k&&(pos.length===1||pieno)||q===k&&pos.length<2){dis(1);yay();es.push(true);pips(4,es);msg(L(`<b>È lui: ${CAR[k].n}!</b> ${CAR[k].d[0].toUpperCase()+CAR[k].d.slice(1)}.`,`<b>It is the ${CAR[k].n}!</b> It ${CAR[k].d}.`));await vai();break}
   const c=coer(q,io,lui);
   if(c>=0){err++;nope();$('#al').classList.add('sh');const av=CAR[q].f(lui.slice(0,c),io.slice(0,c));msg(L(`Non può essere: alla mossa ${c+1} ${CAR[q].n} <b>${av==='C'?'avrebbe condiviso':'avrebbe arraffato'}</b>.`,`Impossible: on move ${c+1} the ${CAR[q].n} <b>would have ${av==='C'?'shared':'grabbed'}</b>.`))}
   else{beep(350,.2);msg(L(`Forse, ma potrebbe essere anche ${pos.filter(z=>z!==q).map(z=>CAR[z].n).join(' o ')}. ${pieno?'Scegli bene.':'Fai un’altra prova.'}`,`Maybe, but it could also be the ${pos.filter(z=>z!==q).map(z=>CAR[z].n).join(' or the ')}. ${pieno?'Choose carefully.':'Test it once more.'}`));if(pieno){err++}}}
 }
 fine(err>2?1:err?2:3,err?L('Quattro sagome smascherate.','Four shadows unmasked.'):L('Quattro su quattro, senza errori!','Four out of four, no mistakes!'));
}

/* ---------- 8. il robot al torneo ---------- */
async function robot(){
 const R=['D','C','C'];let best=9,pr=0,ult;
 const K=[...Object.keys(CAR),'robot'],y=i=>44+i*62,col=()=>R[2]==='C'?'#8fd63c':R[1]==='D'?'#ff8d7d':'#58d6ff';
 const pista=()=>svg(`<path d="M0 0h640v400H0z" fill="#2c8f4e"/>${K.map((k,i)=>`<rect x="0" y="${y(i)-29}" width="640" height="56" fill="${i%2?'#d9763f':'#e58a50'}"/>`).join('')}<path d="M588 15v372" stroke="#fff" stroke-width="10" stroke-dasharray="14 14"/>`+K.map((k,i)=>g('r_'+k,44,y(i)-4,.44,A[k](1,col()))+tx(632,y(i)+8,24,'',I,'end','p_'+k)).join(''));
 pista();
 while(pr<3){pips(3,Array(pr).fill(best===1));
  msg(pr?ult:L('Programma il tuo robot: tre regole e via. Giocherà <b>10 mosse</b> contro ognuno. Vince chi fa più punti in tutto.','Program your robot: three rules and off it goes. It plays <b>10 moves</b> against everyone. Most points overall wins.'));
  await new Promise(ok=>{const T=[L('Alla prima mossa','On the first move'),L('Se l’altro ha condiviso','If the other shared'),L('Se l’altro ha arraffato','If the other grabbed')];const dis=()=>{$('#ctl').innerHTML=`<div class="sw">${T.map((t,i)=>`<span id="w${i}">${t}</span><button type="button" class="${R[i]==='C'?'c':''}" aria-describedby="w${i}">${R[i]==='C'?SH:GR}</button>`).join('')}</div><button type="button" class="btn f">${L('In gara!','Race!')}</button>`;$$('.sw button').forEach((b,i)=>b.onclick=()=>{R[i]=R[i]==='C'?'D':'C';tic();dis();umoreR();if(kb)$$('.sw button')[i].focus()});lega([$('#ctl .btn')],ok)};const umoreR=()=>$('#r_robot').innerHTML=A.robot(R[0]==='C'?1:-1,col());dis()});
  pulisci();pista();msg(L('Quindici partite, centocinquanta mosse…','Fifteen games, a hundred and fifty moves…'));
  const t=torneo(R);for(const z of t.gi){for(const k of K){mv('#r_'+k,44+z[k]*3.9,y(K.indexOf(k))-4,.44);$('#p_'+k).textContent=z[k]}beep(260+rnd(5)*60,.05);await wait(330)}
  const pos=1+K.filter(k=>t.t[k]>t.t.robot).length,win=K.reduce((a,k)=>t.t[k]>t.t[a]?k:a,'robot');best=Math.min(best,pos);pr++;
  const cons=R[0]==='D'?L('Parte arraffando, e gli altri se la legano al dito.','It starts by grabbing, and the others hold a grudge.'):R[2]==='C'?L('È troppo buono: lo squalo se lo mangia.','It is too nice: the shark eats it up.'):R[1]==='D'?L('Arraffa anche con chi è gentile: poi gli rispondono uguale.','It grabs even from nice players: then they do the same back.'):'';
  if(pos===1){yay();$('#r_robot').classList.add('jmp');msg(L(`<b>Primo con ${t.t.robot} punti!</b> Parte gentile, si difende subito e poi perdona.`,`<b>First with ${t.t.robot} points!</b> Starts nice, stands up for itself at once, then forgives.`));pips(3,[...Array(pr-1).fill(0),1]);await vai();break}
  nope();ult=`<b>${pos}° ${L('posto','place')}.</b> ${cons}`.replace('°',EN?['','st','nd','rd','th','th','th'][pos]:'°');msg(ult+(pr<3?' '+L('Cambia una regola.','Change a rule.'):''));ult=$('#msg').innerHTML;if(pr===3)await vai()}
 fine(best===1?(pr===1?3:pr===2?3:2):best<4?2:1,best===1?L('Il tuo robot ha vinto il torneo.','Your robot won the tournament.'):L(`Miglior piazzamento: ${best}° posto.`,`Best result: place ${best}.`));
}

/* ---------- 9. l'orso e il laghetto ---------- */
async function laghetto(){
 const al=['orso','gazza','pinguino'],pes=n=>Array.from({length:24},(_,i)=>`<g class="m" id="f${i}" style="transform:translate(${190+(i%6)*52+(Math.floor(i/6)%2)*18}px,${206+Math.floor(i/6)*36}px) scale(${i<n?.5:0})">${IC.pesce}</g>`).join('');
 const dis=n=>svg(`<path d="M0 0h640v400H0z" fill="#9be07a"/><path d="M0 0h640v96H0z" fill="#9fe3ff"/><path d="M0 100Q160 40 320 92T640 84V130H0Z" fill="#6cc24f"/><ellipse cx="328" cy="262" rx="236" ry="116" fill="#4fa53a"/><ellipse cx="328" cy="258" rx="222" ry="104" fill="#1c9fd6"/><ellipse cx="328" cy="262" rx="206" ry="92" fill="#36b5e8"/>`+pes(n)+g('io',60,250,1.7,pedG())+al.map((k,i)=>g('a_'+k,[150,330,520][i],112,.72,A[k](1))).join('')+`<g id="ou"></g><rect x="14" y="12" width="150" height="44" rx="16" fill="#fff4dc"/>`+tx(89,43,24,L('pesci ','fish ')+n,I,'middle','nf'));
 const agg=n=>{for(let i=0;i<24;i++){const x=190+(i%6)*52+(Math.floor(i/6)%2)*18,y=206+Math.floor(i/6)*36;mv('#f'+i,x,y,i<n?.5:0)}$('#nf').textContent=L('pesci ','fish ')+n};
 const giorno=async(n,io,lo)=>{const me=Math.min(io,n);n-=me;let t=0;for(let i=0;i<3;i++){const p=Math.min(lo,n);n-=p;t+=p;$('#a_'+al[i]).classList.remove('jmp')}agg(n);$('#ou').innerHTML=tx(60,190,34,'+'+me,'#1a56ad');beep(380,.1);await wait(700);const r=Math.min(24,Math.floor(n*1.5));return[me,n,r]};
 let n=24,tot=0,d=0;dis(n);pips(8,[]);
 msg(L('Ogni notte i pesci rimasti aumentano di <b>metà</b>. Pescate in quattro, per 8 giorni. Quanti ne prendi?','Every night the fish left grow by <b>half</b>. Four of you fish, for 8 days. How many do you take?'));
 const es=[];for(d=0;d<8&&n>0;d++){const k=await scegli([0,1,2,3].map(x=>[x,'b']));pulisci();const[me,re,nu]=await giorno(n,k,d?3:2);tot+=me;es.push(true);pips(8,es);
  if(re<1||nu<1){n=0;break}agg(nu);beep(520,.1);msg(L(`Gli altri ne hanno presi ${d?3:2} a testa. Ne restano ${re}, nella notte diventano <b>${nu}</b>. E tu?`,`The others took ${d?3:2} each. ${re} left, overnight they become <b>${nu}</b>. And you?`));n=nu}
 nope();al.forEach(k=>umore('#a_'+k,k,-1));msg(n>0?L(`Hai preso ${tot} pesci, ma il lago è quasi vuoto.`,`You took ${tot} fish, but the lake is nearly empty.`):L(`<b>Lago vuoto al giorno ${d+1}.</b> Tu hai preso ${tot} pesci. Anche se ti trattieni, ci pensano gli altri.`,`<b>Lake empty on day ${d+1}.</b> You took ${tot} fish. Even if you hold back, the others do not.`));await vai(L('Facciamo un patto','Let us make a deal'));
 let pr=0,tr=false;while(!tr&&pr<3){dis(24);pips(3,Array(pr).fill(0));msg(L('Patto per tutti, e chi sgarra salta il turno. <b>Quanti pesci al giorno</b> può prendere ognuno?','A deal for all: cheaters skip a turn. <b>How many fish a day</b> may each one take?'));
  const k=1+await scegli([1,2,3,4].map(x=>[x,'b']));pulisci();let m=24,s=0,g0=0;for(;g0<8&&m>0;g0++){const[me,re,nu]=await giorno(m,k,k);s+=me;m=re<1?0:nu;agg(m);await wait(160)}
  pr++;tr=k===2;tr?yay():nope();msg(tr?L(`<b>${s} pesci a testa</b> e il lago è ancora pieno. Non si può fare meglio!`,`<b>${s} fish each</b> and the lake is still full. You cannot do better!`):k===1?L(`${s} pesci a testa, lago pieno. Ma quanti ne nascono ogni notte? Potete osare di più.`,`${s} fish each, lake full. But how many are born each night? You can dare a bit more.`):L(`Lago vuoto dopo ${g0} giorni: ${s} pesci a testa. Troppi!`,`Lake empty after ${g0} days: ${s} fish each. Too many!`));await vai(tr||pr>2?undefined:L('Cambio patto','Change the deal'))}
 fine(tr?(pr===1?3:pr===2?2:1):1,tr?L('Il patto giusto salva il lago.','The right deal saves the lake.'):L('Il patto giusto era 2 a testa.','The right deal was 2 each.'));
}

/* ---------- 10. la scimmia e il numero ---------- */
async function numero(){
 const al=['pecora','capra','orso','gazza','scimmia'];let T=50,v=0,es=[];const x=n=>40+n*5.6;
 for(let i=0;i<4;i++){pips(4,es);
  svg(`<path d="M0 0h640v400H0z" fill="#2aa889"/><path d="M0 0L320 400L130 400L0 120ZM640 0L320 400L510 400L640 120Z" fill="#35bd9c"/><path d="M0 300h640v100H0z" fill="#17705a"/><path d="M40 300h560" stroke="#fff4dc" stroke-width="14" stroke-linecap="round"/>${[0,25,50,75,100].map(n=>`<path d="M${x(n)} 288v24" stroke="${I}" stroke-width="5"/>`+tx(x(n),346,26,n,'#fff')).join('')}`+al.map((k,j)=>g('a_'+k,90+j*115,92,.8,A[k](1))).join('')+'<g id="ou"></g>'+g('io',x(50),266,1,pedG(),'fast'));
  msg(i?L(`Prima la metà della media era <b>${T}</b>. Ora lo sanno tutti. Nuovo numero?`,`Last time half the average was <b>${T}</b>. Now everyone knows. New number?`):L('Ognuno sceglie un numero da 0 a 100. Vince chi va più vicino alla <b>metà della media</b> di tutti.','Everyone picks a number from 0 to 100. The closest to <b>half the average</b> of all of them wins.'));
  $('#ctl').innerHTML=`<label><output id="ov">50</output><input type="range" id="ra" min="0" max="100" value="50" aria-label="${L('Il tuo numero','Your number')}"></label><button type="button" class="btn f">${L('Scelgo questo','I pick this')}</button>`;
  $('#ra').oninput=e=>{$('#ov').textContent=e.target.value;mv('#io',x(+e.target.value),266)};
  await new Promise(ok=>lega([$('#ctl .btn')],ok));const me=+$('#ra').value;$('#ra').disabled=true;
  const gu=(i?[1.1,.9,.75,.6,.5]:[1.2,.95,.8,.5,.3]).map(f=>Math.max(0,Math.min(100,Math.round(T*f+(Math.random()-.5)*T*.16)))),med=(gu.reduce((a,b)=>a+b)+me)/6,me2=Math.round(med/2*10)/10;
  for(let j=0;j<5;j++){mv('#a_'+al[j],x(gu[j]),246-(gu.slice(0,j).filter(z=>Math.abs(z-gu[j])<8).length)*34,.42);beep(300+j*50,.06);await wait(260)}
  $('#ou').innerHTML=`<path d="M${x(me2)} 302l-13 40h26z" fill="#ffc933"/><rect x="${Math.min(560,Math.max(80,x(me2)))-60}" y="350" width="120" height="42" rx="15" fill="#ffc933"/>`+tx(Math.min(560,Math.max(80,x(me2))),381,28,me2);await wait(500);
  const dm=Math.abs(me-me2),di=gu.map(z=>Math.abs(z-me2)),w=dm<=Math.min(...di);if(w)v++;es.push(w);pips(4,es);w?yay():nope();const ch=al[di.indexOf(Math.min(...di))];
  if(!w)$('#a_'+ch).classList.add('jmp');
  const NM={pecora:L('la pecora','the sheep'),capra:L('la capra','the goat'),orso:L('l’orso','the bear'),gazza:L('la gazza','the magpie'),scimmia:L('la scimmia','the monkey')};
  msg(`${L('La media è','The average is')} ${Math.round(med)}, ${L('la metà è','half is')} <b>${me2}</b>. `+(w?L('<b>Hai vinto tu!</b>','<b>You win!</b>'):me>me2?L(`Vince ${NM[ch]}. Dovevi pensare più in basso: lo fanno anche gli altri.`,`${NM[ch][0].toUpperCase()+NM[ch].slice(1)} wins. You had to think lower: the others do too.`):L(`Vince ${NM[ch]}. Hai pensato troppo avanti: gli altri non ci sono ancora arrivati.`,`${NM[ch][0].toUpperCase()+NM[ch].slice(1)} wins. You thought too far ahead: the others are not there yet.`)));
  T=me2;await vai()}
 fine(v>1?3:v?2:1,L(`${v} ${v===1?'vittoria':'vittorie'} su 4. Se continuaste, finireste tutti a zero.`,`${v} win${v===1?'':'s'} out of 4. If you went on, everyone would end at zero.`));
}

/* ---------- 11. il leone divide ---------- */
async function leone(){
 const al=[['pecora',1],['gazza',2],['riccio',3],['elefante',4],['leone',5]];let tot=0,es=[];
 for(const[k,th]of al){pips(5,es);
  svg(`<path d="M0 0h640v400H0z" fill="#ffb84d"/>${C(320,150,250,'#ffc96f')}<path d="M0 280h640v120H0z" fill="#8a3f1b"/><path d="M0 280h640v16H0z" fill="#b5602f"/>`+g('al',490,180,1.7,A[k](0))+g('io',140,190,2.4,pedG())+'<g id="gm"></g><g id="ou"></g>'+tx(30,52,32,tot+' '+L('gemme','gems'),I,'start'));
  const met=n=>{$('#gm').innerHTML=Array.from({length:10},(_,i)=>{const me=i<10-n,j=me?i:i-(10-n);return gem((me?80:430)+(j%5)*32,328+Math.floor(j/5)*34,1.15)}).join('');umore('#al',k,n<th-1?-1:n>th?1:0);$('#ov').textContent=L(`${10-n} a te, ${n} a lui`,`${10-n} for you, ${n} for them`)};
  $('#ctl').innerHTML=`<label><output id="ov" style="font-size:28px"></output><input type="range" id="ra" min="0" max="10" value="5" aria-label="${L('Gemme per l’altro','Gems for the other')}"></label><button type="button" class="btn f">${L('Ecco la mia offerta','Here is my offer')}</button>`;
  msg(es.length?L('Nuovo ospite, altre 10 gemme. <b>Guardalo in faccia</b>: quanto gli offri?','New guest, 10 more gems. <b>Look at that face</b>: how much do you offer?'):L('Dividi 10 gemme. Se l’altro dice <b>no</b>, non prende niente nessuno. Sposta il cursore e guarda la faccia.','Split 10 gems. If the other says <b>no</b>, nobody gets anything. Move the slider and watch the face.'));
  met(5);$('#ra').oninput=e=>{met(+e.target.value);tic()};await new Promise(ok=>lega([$('#ctl .btn')],ok));const n=+$('#ra').value;$('#ra').disabled=true;await wait(500);
  const si=n>=th;umore('#al',k,si?1:-1);es.push(si);pips(5,es);if(si){tot+=10-n;yay();$('#al').classList.add('jmp')}else{nope();$('#al').classList.add('sh');$('#gm').innerHTML=''}
  $('#ou').innerHTML=fumo(490,50,170,si?L('Affare fatto!','Deal!'):L('Tienitele!','Keep them!'));
  msg(si?(n>th+1?L(`Accetta al volo: ${10-n} a te. Forse bastava meno.`,`Accepted at once: ${10-n} for you. Maybe less was enough.`):L(`Accetta: <b>${10-n} a te</b>. Gli hai letto la faccia.`,`Accepted: <b>${10-n} for you</b>. You read that face.`)):L(`Rifiuta ${n} ${n===1?'gemma':'gemme'}: <b>zero a tutti e due</b>. Meglio niente che un’offerta ingiusta.`,`Refuses ${n} gem${n===1?'':'s'}: <b>zero for both</b>. Better nothing than an unfair offer.`));await vai()}
 svg(`<path d="M0 0h640v400H0z" fill="#ffb84d"/>${C(320,150,250,'#ffc96f')}<path d="M0 280h640v120H0z" fill="#8a3f1b"/>`+g('al',320,180,2,A.leone(1))+Array.from({length:9},(_,i)=>gem(210+i*27,330,1)).join('')+gem(320,372,1.2));
 msg(L('Ora divide il leone: 9 a lui, <b>1 a te</b>. Accetti?','Now the lion splits: 9 for him, <b>1 for you</b>. Do you accept?'));const r=await scegli([[L('Accetto','I accept'),'b'],[L('Tienitele!','Keep them!'),'r']]);if(!r)tot++;umore('#al','leone',r?-1:1);r?nope():beep(500);
 msg(r?L('Per un calcolatore 1 è meglio di 0. Ma <b>tantissime persone</b> rifiutano come te: la giustizia conta.','To a calculator 1 is better than 0. But <b>lots of people</b> refuse like you: fairness matters.'):L('Ragioni come un calcolatore: 1 è più di 0. Ma <b>tantissime persone</b> rifiutano: la giustizia conta.','You think like a calculator: 1 is more than 0. But <b>lots of people</b> refuse: fairness matters.'));await vai();
 fine(tot>28?3:tot>19?2:1,L(`Hai portato a casa ${tot} gemme.`,`You took home ${tot} gems.`));
}

/* ---------- 12. il gufo: riconosci il gioco ---------- */
const VITA=[
 ['polpo','talpa','orso',L('A carta, forbici, sasso tuo fratello ti batte sempre: ha capito che dopo il sasso fai la carta.','At rock, paper, scissors your brother always beats you: he knows that after rock you play paper.')],
 ['talpa','leone','pinguino',L('A tris pensi: «Per chiudere qui alla fine, adesso devo mettere la croce lì».','At noughts and crosses you think: “To win there at the end, I must put my cross here now.”')],
 ['gazza','pinguino','scimmia',L('Due ladri di marmellata in stanze separate. Ognuno accusa l’altro e finiscono in punizione tutti e due.','Two jam thieves in separate rooms. Each one blames the other and both get punished.')],
 ['grillo','capra','leone',L('In un paese tutti guidano a destra. A nessuno conviene, da solo, passare a sinistra.','In a country everyone drives on the right. Nobody gains by switching to the left alone.')],
 ['capra','pappagallo','pinguino',L('Due auto a un incrocio stretto. Nessuna vuole frenare per prima, e si avvicinano…','Two cars at a narrow crossing. Neither wants to brake first, and they get closer…')],
 ['pinguino','orso','gazza',L('In città ci sono mille strade, ma le due pizzerie stanno una accanto all’altra.','The town has a thousand streets, but the two pizzerias are next door to each other.')],
 ['pappagallo','talpa','scimmia',L('Ieri le hai prestato la gomma, oggi lei ti presta la matita. Se tu smetti, smette anche lei.','Yesterday you lent her your rubber, today she lends you her pencil. If you stop, she stops too.')],
 ['orso','polpo','capra',L('Biscotti in comune per la settimana. Ognuno ne prende uno in più: martedì sera la scatola è vuota.','Shared biscuits for the week. Everyone takes one extra: by Tuesday night the box is empty.')],
 ['scimmia','grillo','gazza',L('Per il concorso non voti il disegno che piace a te, ma quello che secondo te voteranno gli altri.','In the contest you do not vote for the drawing you like, but for the one you think others will vote for.')],
 ['leone','pinguino','talpa',L('Ti offre un morso del suo panino enorme. «Uno solo? Allora mangiatelo tutto tu!»','He offers you one bite of his huge sandwich. “Just one? Then eat it all yourself!”')]];
async function gufo(){
 const q=mix(VITA).slice(0,8);let es=[];
 for(const[k,a,b,t]of q){pips(8,es);svg(`<path d="M0 0h640v400H0z" fill="#241a4d"/>${Array.from({length:30},(_,i)=>C((i*97)%640,(i*53)%210,1.5+i%3,'#ffe9a6')).join('')}${C(520,80,46,'#ffe9a6')}<path d="M0 290h640v110H0z" fill="#0e7a5a"/><path d="M0 290h640v16H0z" fill="#a65424"/>`+g('al',320,205,1.9,A.gufo(1))+'<g id="ou"></g>');
  msg(t+' <b>'+L('Chi c’è sotto?','Who is behind it?')+'</b>');const op=mix([k,a,b]);
  const s=await new Promise(ok=>{$('#ctl').innerHTML=`<div class="sos" style="grid-template-columns:repeat(3,minmax(0,1fr))">${op.map(o=>{const z=GI.find(z=>z.a===o);return`<button type="button">${an(o)}${z.nome}</button>`}).join('')}</div>`;lega($$('#ctl button'),ok)});
  const giu=op[s]===k,z=GI.find(z=>z.a===k);es.push(giu);pips(8,es);giu?yay():nope();$('#ou').innerHTML=g('x',540,220,1.3,A[k](1),'jmp');umore('#al','gufo',giu?1:-1);
  msg((giu?L('<b>Esatto!</b> ','<b>Exactly!</b> '):L('<b>Non proprio.</b> ','<b>Not quite.</b> '))+L(`È ${z.il}: ${z.th.toLowerCase()}.`,`It is ${z.il}: ${z.th.toLowerCase()}.`).replace('nash','Nash'));await vai()}
 const n=es.filter(Boolean).length;fine(n>6?3:n>4?2:1,L(`Situazioni riconosciute: ${n} su 8.`,`Situations recognised: ${n} out of 8.`));
}

/* ---------- le dodici partite ---------- */
const GI=[
 {t:L('Batti il polpo','Beat the octopus'),a:'polpo',nome:L('Polpo','Octopus'),il:L('il Polpo','the Octopus'),ic:'palla',c:'#2d7ff0',pg:'#0c2d5e',f:rigori,th:L('Strategia mista','Mixed strategy'),d:L('Se scegli <b>a caso</b>, nessuno può indovinarti. Col dado il polpo ne para solo uno su tre, per quanto sia furbo.','If you choose <b>at random</b>, nobody can guess you. With the die the octopus saves only one in three, however clever he is.'),v:L('Uno studio su oltre mille rigori veri: i professionisti cambiano angolo quasi come se tirassero a sorte.','A study of over a thousand real penalties: professionals change corners almost as if by chance.'),s:L('Nel 1928 John von Neumann dimostrò che, quando quello che vinci tu lo perde l’altro, esiste sempre un modo di giocare che ti protegge anche dall’avversario più bravo. È il teorema del minimax. Lo studio sui rigori è di Ignacio Palacios-Huerta, 2003.','In 1928 John von Neumann proved that when whatever you win the other loses, there is always a way of playing that protects you even from the best opponent. It is the minimax theorem. The penalty study is by Ignacio Palacios-Huerta, 2003.')},
 {t:L('L’ultimo è piccante','The last one is hot'),a:'talpa',nome:L('Talpa','Mole'),il:L('la Talpa','the Mole'),ic:'pepe',c:'#ffb35c',pg:'#6b2f12',f:caramelle,th:L('Ragionare all’indietro','Backward reasoning'),d:L('Parti <b>dalla fine</b>: se gli lasci 1 caramella ha perso, quindi anche se ne lasci 5, 9 o 13.','Start <b>from the end</b>: if you leave 1 sweet, the other has lost. So the same goes for 5, 9 or 13.'),v:L('Lo fai quando parti dall’ora del treno per decidere a che ora svegliarti.','You do it when you start from the train time to decide when to wake up.'),s:L('Nel 1913 Ernst Zermelo studiò così gli scacchi. Ogni gioco a turni senza fortuna né segreti si può, in teoria, risolvere partendo dalla fine.','In 1913 Ernst Zermelo studied chess this way. Any game played in turns, with no luck and no secrets, can in theory be solved from the end.')},
 {t:L('Il sacchetto chiuso','The closed bag'),a:'gazza',nome:L('Gazza','Magpie'),il:L('la Gazza','the Magpie'),ic:'sacco',c:'#b98cff',pg:'#241640',f:sacchetti,th:L('Dilemma del prigioniero','Prisoner’s dilemma'),d:L('A ognuno <b>conviene</b> fare il furbo. Ma se lo fanno tutti e due, stanno peggio di due che si fidano.','Being sly <b>pays</b> for each one. But if both do it, they end up worse than two who trust each other.'),v:L('Due bancarelle abbassano i prezzi per rubarsi i clienti, e alla fine guadagnano meno tutte e due.','Two market stalls cut prices to steal each other’s customers, and in the end both earn less.'),s:L('Merrill Flood e Melvin Dresher lo provarono nel 1950. Albert Tucker, il professore di Nash, lo raccontò con la storia di due prigionieri interrogati in stanze separate.','Merrill Flood and Melvin Dresher tried it in 1950. Albert Tucker, Nash’s professor, told it as the story of two prisoners questioned in separate rooms.')},
 {t:L('Il grillo inquieto','The restless cricket'),a:'grillo',nome:L('Grillo','Cricket'),il:L('il Grillo','the Cricket'),ic:'grillo',c:'#ffe27a',pg:'#1d5a23',f:grillo,th:L('Equilibrio di Nash','Nash equilibrium'),d:L('È la casella dove <b>nessuno vuole più muoversi</b>, se gli altri stanno fermi. Non sempre è la migliore!','It is the cell where <b>nobody wants to move any more</b>, as long as the others stay put. It is not always the best one!'),v:L('Sulle scale mobili si sta tutti dallo stesso lato: a nessuno conviene cambiare da solo.','On escalators everyone stands on the same side: nobody gains by changing alone.'),s:L('John Nash lo scoprì a 21 anni, nel 1950. Dimostrò che un equilibrio c’è sempre, anche quando il grillo gira in tondo, se si può scegliere a caso. Nel 1994 vinse il Nobel per l’economia con John Harsanyi e Reinhard Selten.','John Nash found it at 21, in 1950. He proved that there is always an equilibrium, even when the cricket goes round in circles, if you can choose at random. In 1994 he won the Nobel Prize in economics with John Harsanyi and Reinhard Selten.')},
 {t:L('Due capre, un tronco','Two goats, one log'),a:'capra',nome:L('Capra','Goat'),il:L('la Capra','the Goat'),ic:'ponte',c:'#6fd0ff',pg:'#0d4c74',f:capre,th:L('Gioco del coniglio','Game of chicken'),d:L('Vince chi <b>non cede</b>, ma se nessuno cede perdono tutti. Togliersi una scelta, e farlo vedere, può essere un vantaggio.','Whoever <b>does not give way</b> wins, but if nobody does, everyone loses. Giving up a choice, and showing it, can be an advantage.'),v:L('«Esco alle otto, con te o senza»: se ci credono, saranno puntuali.','“I leave at eight, with or without you”: if they believe it, they will be on time.'),s:L('Thomas Schelling studiò nel 1960 le promesse da cui non si torna indietro. Si usano anche tra paesi, e possono essere pericolose. Vinse il Nobel per l’economia nel 2005.','In 1960 Thomas Schelling studied promises you cannot take back. Countries use them too, and they can be dangerous. He won the Nobel Prize in economics in 2005.')},
 {t:L('Gelati in spiaggia','Ice cream on the beach'),a:'pinguino',nome:L('Pinguino','Penguin'),il:L('il Pinguino','the Penguin'),ic:'gelato',c:'#58d6ff',pg:'#0b6c94',f:gelatai,th:L('La corsa al centro','The race to the centre'),d:L('Se tutti e due vogliono più clienti, finiscono <b>uno accanto all’altro</b>, in mezzo. Anche se ai bagnanti lontani non conviene.','If both want more customers, they end up <b>side by side</b> in the middle. Even if it does not suit the swimmers far away.'),v:L('Ecco perché spesso due benzinai stanno uno di fronte all’altro.','That is why two petrol stations are often right opposite each other.'),s:L('Lo spiegò l’economista Harold Hotelling nel 1929, con due negozi lungo una strada.','The economist Harold Hotelling explained it in 1929, with two shops along a street.')},
 {t:L('Chi si nasconde?','Who is hiding?'),a:'pappagallo',nome:L('Pappagallo','Parrot'),il:L('il Pappagallo','the Parrot'),ic:'masc',c:'#ff8fbc',pg:'#34102d',f:maschere,th:L('Pan per focaccia','Tit for tat'),d:L('Il pappagallo parte gentile, poi <b>ti copia</b>. Con chi rivedi domani conta come ti sei comportato oggi.','The parrot starts nice, then <b>copies you</b>. With people you will see again tomorrow, how you behave today counts.'),v:L('Per capire una persona non basta una volta: contano tante prove, e anche come reagisce.','One meeting is not enough to understand someone: it takes many, and how they react matters too.'),s:L('Si chiama gioco ripetuto. Giocando molte volte con le stesse persone, collaborare può diventare un equilibrio.','It is called a repeated game. When you play many times with the same people, cooperating can become an equilibrium.')},
 {t:L('Il robot al torneo','The robot tournament'),a:'robot',nome:'Robot',il:L('il tuo Robot','your Robot'),ic:'robot',c:'#ffc933',pg:'#17502b',f:robot,th:L('Il torneo di Axelrod','Axelrod’s tournament'),d:L('Vince chi è <b>gentile, pronto a difendersi e capace di perdonare</b>. Lo squalo batte tutti uno per uno, ma in classifica resta indietro.','The winner is <b>nice, ready to stand up for itself and able to forgive</b>. The shark beats everyone one by one, yet falls behind in the table.'),v:L('In una squadra rende di più chi passa la palla, ma non si fa prendere in giro.','In a team, the one who passes the ball but does not get fooled does best.'),s:L('Robert Axelrod organizzò il torneo vero nel 1980, tra programmi mandati da studiosi. Vinse il più corto: «Pan per focaccia», di Anatol Rapoport. Le stesse regole, proprio come il pappagallo.','Robert Axelrod ran the real tournament in 1980, between programs sent by researchers. The shortest one won: “Tit for tat”, by Anatol Rapoport. The same rules as the parrot.')},
 {t:L('Il lago di tutti','Everybody’s lake'),a:'orso',nome:L('Orso','Bear'),il:L('l’Orso','the Bear'),ic:'pesce',c:'#8be0ff',pg:'#215c1d',f:laghetto,th:L('La tragedia dei beni comuni','Tragedy of the commons'),d:L('Quello che è di tutti finisce presto, se ognuno pensa per sé. Una <b>regola condivisa</b> lo fa durare.','What belongs to everyone runs out fast if each one thinks only of themselves. A <b>shared rule</b> makes it last.'),v:L('Pesci del mare, acqua, aria pulita. E anche il bagno della scuola.','Fish in the sea, water, clean air. And the school toilets too.'),s:L('Il nome è di Garrett Hardin, 1968. Elinor Ostrom studiò villaggi che ci riescono da secoli con regole fatte insieme: nel 2009 fu la prima donna a vincere il Nobel per l’economia.','The name comes from Garrett Hardin, 1968. Elinor Ostrom studied villages that have managed for centuries with rules made together: in 2009 she was the first woman to win the Nobel Prize in economics.')},
 {t:L('Metà della media','Half the average'),a:'scimmia',nome:L('Scimmia','Monkey'),il:L('la Scimmia','the Monkey'),ic:'num',c:'#12805a',pg:'#0d4437',f:numero,th:L('Pensare a cosa pensano gli altri','Thinking about what others think'),d:L('Non basta ragionare bene: devi indovinare <b>quanto ragionano gli altri</b>. Basta un passo più di loro, non dieci.','Reasoning well is not enough: you must guess <b>how far the others reason</b>. One step more than them, not ten.'),v:L('Succede con le mode, in Borsa e quando scegli la fila più corta alla cassa.','It happens with fashions, on the stock market and when you choose the shortest queue.'),s:L('Rosemarie Nagel lo provò con delle persone nel 1995, usando i due terzi della media. L’equilibrio di Nash è zero, ma alla prima mano quasi nessuno lo sceglie.','Rosemarie Nagel tried it with people in 1995, using two thirds of the average. The Nash equilibrium is zero, but in the first round hardly anyone picks it.')},
 {t:L('Dieci gemme in due','Ten gems for two'),a:'leone',nome:L('Leone','Lion'),il:L('il Leone','the Lion'),ic:'gemme',c:'#ff9b4a',pg:'#5e2208',f:leone,th:L('Il gioco dell’ultimatum','The ultimatum game'),d:L('Un’offerta misera si può rifiutare anche <b>perdendoci</b>. Chi divide deve mettersi nei panni dell’altro.','A stingy offer can be refused even <b>at a loss</b>. Whoever splits must step into the other’s shoes.'),v:L('Quando dividi una torta: se esageri, la prossima volta non te la fanno più tagliare.','When you cut a cake: overdo it, and next time they will not let you hold the knife.'),s:L('Werner Güth e i suoi colleghi lo provarono nel 1982. Le offerte molto basse vengono rifiutate spesso, anche se per il puro calcolo converrebbe accettarle.','Werner Güth and his colleagues tried it in 1982. Very low offers are often refused, even though pure calculation says to accept them.')},
 {t:L('La sfida del gufo','The owl’s challenge'),a:'gufo',nome:L('Gufo','Owl'),il:L('il Gufo','the Owl'),ic:'stella',c:'#6d4bb3',pg:'#140d30',f:gufo,th:L('La teoria dei giochi','Game theory'),d:L('Hai imparato a vedere <b>il gioco nascosto</b> dentro le situazioni: chi gioca, che mosse ha, che cosa vuole.','You have learnt to see <b>the hidden game</b> inside situations: who is playing, what moves they have, what they want.'),v:L('La prossima volta che litigate per qualcosa, chiediti: a che gioco stiamo giocando? Si può cambiare?','Next time you argue over something, ask: which game are we playing? Can we change it?'),s:L('John von Neumann e Oskar Morgenstern fondarono la teoria dei giochi con un libro del 1944. Nash, nel 1950, trovò un equilibrio valido per tutti i giochi, anche quelli in cui si vince o si perde insieme.','John von Neumann and Oskar Morgenstern founded game theory with a book in 1944. In 1950 Nash found an equilibrium that works for every game, even those where you win or lose together.')}];
const inc=()=>GI.filter((_,i)=>S.st[i+1]).length,tots=()=>GI.reduce((a,_,i)=>a+(S.st[i+1]||0),0),SERVE=8;
const GRA=[[0,L('Pedina','Pawn')],[6,L('Curioso al tavolo','Curious player')],[14,L('Testa fina','Sharp mind')],[22,L('Stratega','Strategist')],[30,L('Maestro del tavolo','Master of the table')]];

function fine(n,txt){
 const i=GI.indexOf(G)+1,nuovo=!S.st[i];S.st[i]=Math.max(S.st[i]||0,n);save();conto();fan();$('#play').classList.add('vinto');$('#pip').innerHTML='';
 svg(`<path d="M0 0h640v400H0z" fill="${G.c}"/>${Array.from({length:12},(_,k)=>`<path d="M320 210L${320+700*Math.cos(k*.5236)} ${210+700*Math.sin(k*.5236)}L${320+700*Math.cos(k*.5236+.26)} ${210+700*Math.sin(k*.5236+.26)}Z" fill="#fff" opacity=".18"/>`).join('')}${Array.from({length:22},(_,k)=>`<g transform="translate(${(k*89)%640} 0)"><rect class="cor" style="animation-delay:-${(k*.37)%2.6}s" width="13" height="9" fill="${['#ff6f9f','#ffc933','#fff','#2d7ff0','#8fd63c'][k%5]}"/></g>`).join('')}`+X(320,352,120,18,'#00000033')+g('al',320,210,2.2,A[G.a](1),'jmp')+`<rect x="215" y="346" width="210" height="46" rx="23" fill="${I}"/>`+tx(320,378,27,G.nome,'#fff'));
 const nx=prossima();
 $('#hh').innerHTML=`<div>${stars(n)}</div><p class="num">${txt}${n<3?' '+L('Rigioca per le 3 stelle.','Play again for 3 stars.'):''}</p>`;
 $('#msg').innerHTML=`<span class="nome" style="display:block;margin-bottom:8px" tabindex="-1">${G.th}</span>${G.d}`;
 $('#ctl').innerHTML=`<p class="vita">${G.v}</p><details style="width:100%"><summary>${L('La storia vera','The true story')}</summary><p>${G.s}</p></details><button type="button" class="btn w" id="ri">${L('Rigioca','Play again')}</button><a class="btn" href="#${i===12||!nx?'':'g'+nx}">${i===12||!nx?L('Al tavolo','To the table'):L('Prossima partita','Next game')}</a>`;
 $('#ri').onclick=gioca;if(S.leg)leggi(G.th+'. '+$('#msg').textContent.slice(G.th.length));$('.nome').focus({preventScroll:true});if(innerWidth<861)scrollTo(0,0)}
function prossima(){for(let i=1;i<=12;i++)if(!S.st[i]&&(i<12||inc()>=SERVE))return i;return 0}
function gioca(){run++;$('#play').classList.remove('vinto');const i=GI.indexOf(G)+1;$('#play').style.setProperty('--pg',G.pg);$('#play').style.setProperty('--pgs',G.c);$('#hh').innerHTML=`<p class="num">${L('Partita','Game')} ${i} ${L('di','of')} 12</p><h2 tabindex="-1">${G.t}</h2>`;pulisci();$('#pip').innerHTML='';G.f()}

/* ---------- pagine ---------- */
const conto=()=>$('#conto').textContent=`${tots()} / 36 ★`;
function casa(){
 const nx=prossima(),t=tots(),gi=GRA.filter(x=>x[0]<=t).length-1,su=GRA[gi+1];
 $('#posti').innerHTML=GI.map((z,i)=>{const on=S.st[i+1];return`<li><a href="#g${i+1}" class="${on?'on':'sil'}" aria-label="${on?z.nome:L('Giocatore misterioso','Mystery player')}, ${z.t}">${an(z.a)}${on?`<b>${z.nome}</b>`:''}</a></li>`}).join('');
 $('#via').href='#g'+(nx||12);$('#via').textContent=nx?(inc()?L('Continua: ','Continue: ')+GI[nx-1].t:L('Siediti e gioca','Sit down and play')):L('Rigioca la sfida finale','Replay the final challenge');
 $('#grado').innerHTML=`<small>${L('Il tuo grado','Your rank')}</small><strong>${GRA[gi][1]}</strong><i style="--w:${t/36*100}%"></i><small>${su?L(`${t} stelle su 36. A ${su[0]} diventi «${su[1]}».`,`${t} stars out of 36. At ${su[0]} you become “${su[1]}”.`):L(`${t} stelle su 36. Il tavolo è tuo.`,`${t} stars out of 36. The table is yours.`)}</small>`;
 $('#mappa').innerHTML=GI.map((z,i)=>{const lock=i===11&&inc()<SERVE;return`<li class="${i+1===nx?'ora':''} ${lock?'lock':''}"><a href="#${lock?'':'g'+(i+1)}" ${lock?'aria-disabled="true"':''}>${i+1===nx?ped():''}<span class="cas" style="--c:${z.c}"><em>${i+1}</em><svg viewBox="-38 -38 76 76" aria-hidden="true">${IC[z.ic]}</svg></span><strong>${z.t}</strong>${lock?`<small>${L(`Si apre con ${SERVE} animali`,`Opens with ${SERVE} animals`)}</small>`:stars(S.st[i+1]||0)}</a></li>`}).join('')}
function storia(){$('#album').innerHTML=GI.map((z,i)=>{const on=S.st[i+1];return`<li><span class="${on?'':'sil'}" style="display:contents">${an(z.a)}</span><h3>${on?z.th:'?'}</h3><p>${on?z.d:L(`Lo scopri in «${z.t}».`,`You find out in “${z.t}”.`)}</p></li>`}).join('')}
const VEC={rigori:'g1',dilemma:'g3',equilibri:'g4',torneo:'g8',inizio:''};
function route(){
 let h=location.hash.slice(1);if(h in VEC){location.replace('#'+VEC[h]);return}
 run++;try{speechSynthesis.cancel()}catch(e){}
 const m=/^g(\d+)$/.exec(h),n=m&&+m[1],ok=n>=1&&n<=12&&(n<12||inc()>=SERVE||S.st[12]);
 $('#casa').hidden=ok||h==='storia';$('#play').hidden=!ok;$('#storia').hidden=h!=='storia';$('#esci').hidden=!(ok||h==='storia');$('#leg').hidden=!ok;conto();
 if(ok){G=GI[n-1];gioca()}else if(h==='storia')storia();else casa();
 scrollTo(0,0);document.title=(ok?G.t+' · ':'')+L('Il Tavolo di Nash','Nash’s Table')}
const tasti=()=>{$('#snd').setAttribute('aria-pressed',!!S.snd);$('#leg').setAttribute('aria-pressed',!!S.leg)};
$('#snd').onclick=()=>{S.snd=!S.snd;save();tasti();tic()};
$('#leg').onclick=()=>{S.leg=!S.leg;save();tasti();S.leg?leggi($('#msg').textContent):speechSynthesis.cancel()};
tasti();addEventListener('hashchange',route);route();
window.__nash={S,A,an,IC,GI,pedG,torneo,salti,vende,rispondi,polpoPensa,CAR,coer};
}
