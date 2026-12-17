// Copertina (mac/copertina*.png, per la home) e immagine social (mac/og.png) della Sala Giochi Retrò,
// ritagliate dai giochi veri. Uso: un server nella cartella edu (python3 -m http.server 8797), poi
//   node tools/sala.mjs http://127.0.0.1:8797 && python3 tools/og.py mac && python3 tools/home.py      (serve playwright)
import fs from 'node:fs';import {createRequire} from 'node:module';import {homedir} from 'node:os';
const {chromium}=createRequire(homedir()+'/node_modules/')('playwright');
const base=process.argv[2],b=await chromium.launch({args:['--mute-audio']}),c={};
for(const [k,p] of [['s','scacchi'],['d','mac/disco'],['r','mac/rocca']]){
  const g=await b.newPage({viewport:{width:1200,height:630},locale:'it-IT'});
  if(k==='d')await g.addInitScript(()=>localStorage.discoVolante='{"colour":true}'); // scacchi in bianco e nero, gli altri a colori: ci sono tutti e due
  await g.goto(`${base}/${p}/#og`);await g.waitForTimeout(1500);
  if(k==='d')await g.evaluate('bubble=null'); // senza fumetto
  await g.waitForTimeout(800);c[k]=await g.evaluate(()=>document.querySelector('canvas').toDataURL());await g.close();
}
// ritaglio x,y,w,h della scena (512x342), ingrandito di z
const q=(k,x,y,w,h,z,X,Y)=>`<div style="position:absolute;left:${X}px;top:${Y}px;width:${w*z}px;height:${h*z}px;background:url(${c[k]}) ${-x*z}px ${-y*z}px/${512*z}px ${342*z}px;image-rendering:pixelated"></div>`;
const t=(s,px,X,Y,o='')=>`<div style="position:absolute;left:${X}px;top:${Y}px;font:${px}px/1 'Press Start 2P';color:#fff;white-space:nowrap;${o}">${s}</div>`;
const pagina=x=>`<!doctype html><link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=block" rel="stylesheet"><body style="margin:0;background:#000;overflow:hidden">${x}`;
const foto=async(x,w,h)=>{const g=await b.newPage({viewport:{width:w,height:h}});await g.setContent(pagina(x));await g.waitForTimeout(1500);const f=await g.screenshot();await g.close();return f};
for(const [f,a,z] of [['copertina','SALA GIOCHI','RETRO’'],['copertina-en','RETRO','GAME ROOM']])
  fs.writeFileSync(`mac/${f}.png`,await foto(q('d',197,46,98,114,2,0,0)+q('r',352,232,100,56,2,200,0)+q('s',66,188,100,56,2,200,116)+t(a,16,16,252)+t(z,16,16,274)+t('▶',24,352,256),400,300));
const col=(k,x,y,X,s)=>q(k,x,y,117,122,3,X,142)+t(s,s.length>16?19:20,X,528);
fs.writeFileSync('mac/og.png',await foto(t('SALA GIOCHI RETRO’',60,56,48)+col('s',56,162,48,'SCACCHI D’ARME')+col('d',190,45,424,'DISCO VOLANTE')+col('r',346,192,800,'PRINCESS OF PERSIA'),1200,630));
await b.close();
