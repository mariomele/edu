/* Babbo Natale e la fisica: tutti i numeri del gioco. Ipotesi dichiarate nel gioco, costanti vere. */
var FIS=(function(){
const c=299792458,suono=343,g=9.81;
const bambini=2.4e9;           // UNICEF su dati ONU (WPP 2024): 2,416 miliardi di persone sotto i 18 anni nel 2022
const perCasa=2;               // ipotesi: in media due bambini per casa
const case_=bambini/perCasa;   // 1,2 miliardi di case
const ore=33,notte=ore*3600;   // dalle 22 a Kiribati (UTC+14) alle 6 alle Samoa Americane (UTC-11)
const tCasa=notte/case_;       // secondi a disposizione per casa
const renna=130,trainoRenna=130,lunRenna=2; // kg di una renna, kg che tira su una slitta, metri di una renna in fila
const babbo=120;               // kg, ipotesi
const eiffel=10100e3,piramide=2.6e6; // kg della Torre Eiffel, m3 della Grande Piramide
const equatore=40075e3,solTerra=1.496e11; // metri
const sole=1.74e17;            // watt di luce del Sole che arrivano sulla Terra
const energiaMondo=6.2e20;     // joule usati dall'umanità in un anno (Energy Institute 2024: 620 EJ)
const meteoraMax=72e3;         // m/s, le meteore più veloci
const uccelloMax=21;           // kg, il più pesante uccello che vola (otarda)
const kcal=4184;
const v=(d,t=tCasa)=>d/t;      // velocità per fare il salto d nel tempo t
return{c,suono,g,bambini,perCasa,case_,ore,notte,tCasa,renna,trainoRenna,lunRenna,babbo,eiffel,piramide,equatore,solTerra,sole,energiaMondo,meteoraMax,uccelloMax,kcal,
 v,
 giro:d=>d*case_,                                   // metri del giro passando di casa in casa
 renne:m=>Math.ceil((m+babbo)/trainoRenna),         // quante renne servono per tirare m kg di regali più Babbo
 frenata:(d,t=tCasa)=>4*d/(t*t),                    // m/s2: parte da fermo e si ferma dopo d in t (metà accelera, metà frena)
 gamma:b=>1/Math.sqrt(1-b*b),                       // quanto diventa più difficile spingerlo, b = v/c
 ali:(m,vel,cl=1.2,rho=1.2)=>2*m*g/(rho*vel*vel*cl),// m2 di ali per volare a vel m/s
 calore:(vel,area=1,rho=1.2)=>.5*rho*area*vel*vel*vel, // watt di attrito dell'aria su 1 m2
 cinetica:(m,vel)=>.5*m*vel*vel,
 salita:(m,h)=>m*g*h,                               // joule per risalire un camino alto h
 anni:s=>s/(365.25*86400)};
})();
if(typeof module!=='undefined')module.exports=FIS;
