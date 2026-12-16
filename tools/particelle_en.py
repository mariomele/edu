#!/usr/bin/env python3
"""Build particelle/en/index.html from the Italian particelle/index.html.

Every Italian string must still be found: if a pair is missing the script stops, so after
editing the Italian game, run it again and fix the pairs it names.
"""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
s = (ROOT / 'particelle/index.html').read_text()

# one pair per entry: Italian line, then English line
PAIRS = '''
<html lang="it">
<html lang="en">

<title>Lo zoo delle particelle</title>
<title>The Particle Zoo</title>

content="Imparare giocando"
content="Learning by playing"

href="favicon.svg"
href="../favicon.svg"

href="apple-touch-icon.png"
href="../apple-touch-icon.png"

og:title" content="Lo zoo delle particelle"
og:title" content="The Particle Zoo"

og:url" content="https://mariomele.github.io/edu/particelle/"
og:url" content="https://mariomele.github.io/edu/particelle/en/"

edu/particelle/og.png
edu/particelle/en/og.png

Le particelle come creature colorate su una collina, con il bosone di Higgs sulla montagna innevata.
The particles as colourful creatures on a hill, with the Higgs boson on the snowy mountain.

og:locale" content="it_IT"
og:locale" content="en_US"

locale:alternate" content="en_US"
locale:alternate" content="it_IT"

href="#">Lo zoo delle particelle</a>
href="#">The Particle Zoo</a>

0 su 17</span>
0 of 17</span>

href="https://mariomele.github.io/edu/particelle/en/" lang="en" hreflang="en" aria-label="English">EN</a>
href="https://mariomele.github.io/edu/particelle/" lang="it" hreflang="it" aria-label="Italiano">IT</a>

hidden>Esci</a>
hidden>Exit</a>

Il gioco ha bisogno di JavaScript per partire.
The game needs JavaScript to start.

Trova le 17 creature dell’universo
Find the 17 creatures of the universe

Sono le particelle elementari: tutto quello che tocchi è fatto di loro.
They are the elementary particles: everything you touch is made of them.

href="#m1">Prima missione</a>
href="#m1">First mission</a>

</i>Quark</span>
</i>Quarks</span>

</i>Leptoni</span>
</i>Leptons</span>

</i>Bosoni delle forze</span>
</i>Force bosons</span>

</i>Bosone di Higgs</span>
</i>Higgs boson</span>

aria-label="La scena della missione"
aria-label="The mission scene"

La numero 18 tocca a te</h1>
Number 18 is up to you</h1>

Con 17 particelle si spiega tutta la materia che conosciamo, dalle stelle ai calzini. Ma è solo il 5% circa dell’universo. Come sarà la prossima creatura?
With 17 particles we can explain all the matter we know, from stars to socks. But that is only about 5% of the universe. What will the next creature look like?

Come si chiama?<input
What is it called?<input

Per esempio, brillone
For example, sparklon

Chi la scopre?<input
Who discovers it?<input

placeholder="Il tuo nome"
placeholder="Your name"

href="#">Portala allo zoo</a>
href="#">Take it to the zoo</a>

Quattro misteri ancora aperti
Four mysteries still open

<dt>Materia oscura</dt><dd>Tiene insieme le galassie con la sua gravità, ma nessun rivelatore l’ha mai vista.
<dt>Dark matter</dt><dd>Its gravity holds galaxies together, but no detector has ever seen it.

<dt>Gravità</dt><dd>Il Modello Standard non la spiega. Forse ha un suo bosone, il gravitone: nessuno lo ha trovato.
<dt>Gravity</dt><dd>The Standard Model does not explain it. It may have its own boson, the graviton: nobody has found it.

<dt>Antimateria</dt><dd>Dopo il Big Bang dovevano essercene quantità uguali. Perché è rimasta quasi solo materia?
<dt>Antimatter</dt><dd>After the Big Bang there should have been equal amounts. Why is almost only matter left?

<dt>Neutrini</dt><dd>Hanno una massa, minuscola. Nessuno sa quanto vale, né da dove viene.
<dt>Neutrinos</dt><dd>They have a mass, a tiny one. Nobody knows how big it is, or where it comes from.

Da qui al CERN
From here to CERN

<dt>A ogni età</dt><dd>Il CERN di Ginevra ha un museo da toccare, il <a href="https://visit.cern/science-gateway">Science Gateway</a>. L’ingresso è gratis.
<dt>At any age</dt><dd>CERN in Geneva has a hands-on museum, the <a href="https://visit.cern/science-gateway">Science Gateway</a>. Entry is free.

<dt>Alle superiori</dt><dd>Con le <a href="https://masterclass.infn.it">Masterclass dell’INFN</a> passi un giorno da fisico e analizzi dati veri dell’LHC.
<dt>In high school</dt><dd>With the <a href="https://physicsmasterclasses.org">International Masterclasses</a> you spend a day as a physicist and analyse real LHC data.

<dt>Da grandi</dt><dd>Al CERN lavorano fisici, ma anche ingegneri, informatici, elettricisti e saldatori.
<dt>When you grow up</dt><dd>Physicists work at CERN, and so do engineers, programmers, electricians and welders.

<dt>Adesso</dt><dd>Torna in sala di controllo e prova le <a href="#libero">collisioni libere</a>.
<dt>Now</dt><dd>Go back to the control room and try <a href="#libero">free collisions</a>.

Gli atomi fatti con queste particelle stanno nel <a href="https://mariomele.github.io/edu/elementi/">Gioco degli Elementi</a>.
The atoms made of these particles live in the <a href="https://mariomele.github.io/edu/elementi/en/">Elements Game</a>.

Gioco indipendente, non collegato al CERN. Le collisioni sono simulate e semplificate; date, luoghi e masse sono quelli veri.
An independent game, not connected to CERN. The collisions are simulated and simplified; dates, places and masses are the real ones.

f:'Bosone, porta una forza',h:'Bosone di Higgs'}
f:'Boson, carries a force',h:'Higgs boson'}

l:'Leptone'
l:'Lepton'

n:'Quark up'
n:'Up quark'

n:'Quark charm'
n:'Charm quark'

n:'Quark top'
n:'Top quark'

n:'Gluone'
n:'Gluon'

n:'Bosone di Higgs'
n:'Higgs boson'

n:'Quark down'
n:'Down quark'

n:'Quark strange'
n:'Strange quark'

n:'Quark bottom'
n:'Bottom quark'

n:'Fotone'
n:'Photon'

n:'Elettrone'
n:'Electron'

n:'Muone'
n:'Muon'

n:'Bosone Z'
n:'Z boson'

n:'Bosone W'
n:'W boson'

n:'Neutrino elettronico'
n:'Electron neutrino'

n:'Neutrino muonico'
n:'Muon neutrino'

n:'Neutrino tauonico'
n:'Tau neutrino'

ge:'Prima'
ge:'First'

ge:'Seconda'
ge:'Second'

ge:'Terza'
ge:'Third'

Circa 5 × 10<sup>−25</sup> secondi
About 5 × 10<sup>−25</sup> seconds

Circa 10<sup>−22</sup> secondi
About 10<sup>−22</sup> seconds

Circa 3 × 10<sup>−13</sup> secondi
About 3 × 10<sup>−13</sup> seconds

Circa 3 × 10<sup>−25</sup> secondi
About 3 × 10<sup>−25</sup> seconds

ma:'2,2 MeV'
ma:'2.2 MeV'

ma:'1,27 GeV'
ma:'1.27 GeV'

ma:'4,7 MeV'
ma:'4.7 MeV'

ma:'4,2 GeV'
ma:'4.2 GeV'

ma:'0,511 MeV'
ma:'0.511 MeV'

ma:'105,7 MeV'
ma:'105.7 MeV'

ma:'1,777 GeV'
ma:'1.777 GeV'

ma:'91,2 GeV'
ma:'91.2 GeV'

ma:'80,4 GeV'
ma:'80.4 GeV'

ma:'Meno di 1 eV, ma non zero'
ma:'Less than 1 eV, but not zero'

vi:'2,2 microsecondi'
vi:'2.2 microseconds'

ca:'+1 o −1'
ca:'+1 or −1'

Sono leggero e ho la punta in su. Due di me e un down fanno un protone.
I am light and my tip points up. Two of me and one down make a proton.

Stanford, 1968. Gli elettroni sparati contro i protoni rimbalzavano su qualcosa di piccolissimo: eravamo noi.
Stanford, 1968. Electrons fired at protons bounced off something very tiny: it was us.

Mi hanno scoperto due laboratori diversi, e lo hanno annunciato lo stesso giorno.
Two different labs discovered me, and announced it on the same day.

11 novembre 1974. Samuel Ting a Brookhaven e Burton Richter a Stanford: Nobel a tutti e due.
11 November 1974. Samuel Ting at Brookhaven and Burton Richter at Stanford: a Nobel Prize for both.

Sono la particella elementare più pesante. Decado così in fretta che non riesco a stringere amicizia con nessun quark.
I am the heaviest elementary particle. I decay so fast that I never manage to make friends with another quark.

Fermilab, vicino a Chicago, 1995. Mi cercavano dal 1977.
Fermilab, near Chicago, 1995. They had been looking for me since 1977.

Sono la molla che tiene insieme i quark. Se provi a separarli, l’energia della molla cresce.
I am the spring that holds quarks together. If you try to pull them apart, the energy in the spring grows.

DESY, Amburgo, 1979. Ogni tanto i getti erano tre invece di due: il terzo ero io.
DESY, Hamburg, 1979. Now and then there were three jets instead of two: the third one was me.

Vengo da un campo che riempie tutto lo spazio, come neve. Chi ci affonda ha massa, chi ci scivola sopra no.
I come from a field that fills all of space, like snow. Those who sink in have mass, those who glide over it do not.

CERN, 4 luglio 2012, con gli esperimenti ATLAS e CMS. Peter Higgs e François Englert ci avevano pensato nel 1964.
CERN, 4 July 2012, with the ATLAS and CMS experiments. Peter Higgs and François Englert had thought of it in 1964.

Ho la punta in giù. Due di me e un up fanno un neutrone.
My tip points down. Two of me and one up make a neutron.

Stanford, 1968. Mi scoprirono insieme a up, dentro i protoni.
Stanford, 1968. They discovered me together with up, inside protons.

Le mie particelle vivevano molto più del previsto e nessuno capiva perché. Così le chiamarono strane.
My particles lived much longer than expected and nobody knew why. So they called them strange.

Manchester, 1947. George Rochester e Clifford Butler pubblicarono la foto di una V in una camera a nebbia.
Manchester, 1947. George Rochester and Clifford Butler published the photo of a V in a cloud chamber.

Dentro le particelle che formo faccio un passetto di qualche millimetro, poi decado. Così i rivelatori mi riconoscono.
Inside the particles I form I take a little step of a few millimetres, then I decay. That is how detectors recognise me.

Fermilab, 1977. Mi scoprì la squadra di Leon Lederman, in un picco di coppie di muoni come il tuo.
Fermilab, 1977. Leon Lederman’s team discovered me, in a peak of muon pairs just like yours.

Sono la luce. Non ho massa, perciò viaggio sempre alla velocità più alta che esista.
I am light. I have no mass, so I always travel at the highest speed there is.

Berna, 1905. Albert Einstein capì che la luce è fatta di quanti.
Bern, 1905. Albert Einstein realised that light is made of quanta.

Corro nei fili e accendo le lampadine. Formo anche le nuvole attorno ai nuclei degli atomi.
I run through wires and light up bulbs. I also form the clouds around the nuclei of atoms.

Cambridge, 1897, Joseph John Thomson. Sono la prima particella elementare mai scoperta.
Cambridge, 1897, Joseph John Thomson. I am the first elementary particle ever discovered.

Sono come un elettrone, ma con una massa 207 volte più grande. Porto il casco perché attraverso i muri.
I am like an electron, but with a mass 207 times bigger. I wear a helmet because I go through walls.

Pasadena, 1936, Carl Anderson e Seth Neddermeyer. Il fisico Isidor Rabi chiese: «E questo chi l’ha ordinato?»
Pasadena, 1936, Carl Anderson and Seth Neddermeyer. The physicist Isidor Rabi asked: “Who ordered that?”

Sono il fratellone dell’elettrone: la mia massa è quasi il doppio di quella di un protone.
I am the electron’s big brother: my mass is almost twice that of a proton.

Stanford, 1975. Martin Perl notò collisioni con un elettrone, un muone e nient’altro di visibile.
Stanford, 1975. Martin Perl noticed collisions with one electron, one muon and nothing else in sight.

Porto la forza debole, come W, ma senza carica. Quando decado posso diventare due muoni.
I carry the weak force, like W, but without charge. When I decay I can turn into two muons.

CERN, 1983. Mi scoprirono pochi mesi dopo W.
CERN, 1983. They discovered me a few months after W.

Attraverso la Terra intera senza accorgermene. Ogni secondo, miliardi di noi passano dall’unghia del tuo pollice.
I cross the whole Earth without noticing. Every second, billions of us pass through your thumbnail.

Savannah River, 1956. Frederick Reines e Clyde Cowan mi scoprirono accanto a un reattore nucleare.
Savannah River, 1956. Frederick Reines and Clyde Cowan discovered me next to a nuclear reactor.

Porto il casco come il muone: nasciamo spesso insieme.
I wear a helmet like the muon: we are often born together.

Brookhaven, 1962. Lederman, Schwartz e Steinberger dimostrarono che esiste più di un tipo di neutrino.
Brookhaven, 1962. Lederman, Schwartz and Steinberger proved that there is more than one type of neutrino.

Ho i baffi come il tau. Sono l’ultimo leptone scoperto.
I have a moustache like the tau. I am the last lepton to be discovered.

Fermilab, 2000. Nei primi dati mi trovarono solo quattro volte.
Fermilab, 2000. In the first data they found me only four times.

Trasformo un quark in un altro. Senza di me il Sole non si accenderebbe.
I turn one quark into another. Without me the Sun would not light up.

CERN, gennaio 1983, con la squadra di Carlo Rubbia. Nobel l’anno dopo, con Simon van der Meer.
CERN, January 1983, with Carlo Rubbia’s team. A Nobel Prize the next year, with Simon van der Meer.

['Dentro l’oro','Un anello, oggi'
['Inside gold','A ring, today'

['Materia e antimateria','Frascati, 1961'
['Matter and antimatter','Frascati, 1961'

['Chi è passato?'
['Who went by?'

['La V dal nulla'
['The V from nowhere'

['Il trigger','Stanford, 1975'
['The trigger','Stanford, 1975'

['Tre getti','Amburgo, 1979'
['Three jets','Hamburg, 1979'

['L’invisibile'
['The invisible one'

['Picchi di massa'
['Mass peaks'

['Il più pesante'
['The heaviest'

['Il bosone di Higgs'
['The Higgs boson'

['Particella elementare','Una particella che, per quanto ne sappiamo, non è fatta di pezzi più piccoli.']
['Elementary particle','A particle that, as far as we know, is not made of smaller pieces.']

['Quark','Le particelle che formano protoni e neutroni. Ce ne sono sei tipi, e non si vedono mai da soli.']
['Quark','The particles that make up protons and neutrons. There are six types, and they are never seen alone.']

['Confinamento','Se allontani due quark, l’energia tra loro cresce finché ne nascono altri due. Per questo un quark non resta mai solo.']
['Confinement','If you pull two quarks apart, the energy between them grows until two more are born. That is why a quark is never left alone.']

['Mesone','Una particella fatta di un quark e di un antiquark.']
['Meson','A particle made of a quark and an antiquark.']

['Antiparticella','La gemella di una particella: stessa massa, carica opposta.']
['Antiparticle','A particle’s twin: same mass, opposite charge.']

['Annichilazione','Una particella incontra la sua antiparticella: spariscono tutte e due e la loro energia diventa altre particelle.']
['Annihilation','A particle meets its antiparticle: both disappear and their energy becomes other particles.']

['Cavità a radiofrequenza','Il tratto dell’acceleratore dove un campo elettrico spinge le particelle a ogni giro.']
['Radiofrequency cavity','The part of the accelerator where an electric field pushes the particles on every lap.']

['Dipolo','Il magnete che curva il fascio e lo tiene dentro l’anello.']
['Dipole','The magnet that bends the beam and keeps it inside the ring.']

Unità di energia: elettronvolt, un milione e un miliardo di elettronvolt. I fisici le usano anche per la massa, perché massa ed energia si trasformano una nell’altra.
Units of energy: electronvolt, a million and a billion electronvolts. Physicists use them for mass too, because mass and energy turn into each other.

['Evento','Una collisione, con tutto quello che il rivelatore ha registrato.']
['Event','A collision, with everything the detector recorded.']

['Tracciatore','La parte più interna del rivelatore. Registra il percorso delle particelle con carica elettrica.']
['Tracker','The innermost part of the detector. It records the path of particles with an electric charge.']

['Calorimetro elettromagnetico','Lo strato che ferma elettroni e fotoni e misura la loro energia.']
['Electromagnetic calorimeter','The layer that stops electrons and photons and measures their energy.']

['Calorimetro adronico','Lo strato che ferma le particelle fatte di quark, come i protoni, e misura la loro energia.']
['Hadronic calorimeter','The layer that stops particles made of quarks, such as protons, and measures their energy.']

['Camere per muoni','Lo strato più esterno. Ci arrivano quasi solo i muoni.']
['Muon chambers','The outermost layer. Almost only muons get there.']

['Camera a nebbia','Una scatola piena di vapore: dove passa una particella carica si forma una scia di goccioline.']
['Cloud chamber','A box full of vapour: where a charged particle goes by, a trail of droplets forms.']

['Decadimento','Una particella si trasforma in altre più leggere.']
['Decay','A particle turns into lighter ones.']

['Vertice','Il punto da cui partono le tracce: lì c’è stata una collisione o un decadimento.']
['Vertex','The point where tracks start: a collision or a decay happened there.']

['Trigger','Il sistema che sceglie in un attimo quali eventi salvare. All’LHC le collisioni sono troppe per tenerle tutte.']
['Trigger','The system that chooses in a flash which events to save. At the LHC there are too many collisions to keep them all.']

['Getto','Lo spruzzo di particelle che nasce da un quark o da un gluone.']
['Jet','The spray of particles that comes from a quark or a gluon.']

['Quantità di moto trasversa','Quanto una particella va di lato rispetto ai fasci. Sommando le frecce di tutte le particelle il totale è zero.']
['Transverse momentum','How much a particle moves sideways from the beams. If you add up the arrows of all the particles, the total is zero.']

['Energia mancante','Quello che serve per far tornare la somma a zero. Di solito è un neutrino, scappato senza farsi vedere.']
['Missing energy','What it takes to bring the sum back to zero. It is usually a neutrino that slipped away unseen.']

['Massa invariante','La massa della particella di partenza, calcolata da energia e direzioni di quelle in cui è decaduta.']
['Invariant mass','The mass of the original particle, worked out from the energy and directions of the ones it decayed into.']

['Risonanza','Un picco nel grafico della massa: lì c’è una particella.']
['Resonance','A peak in the mass graph: there is a particle there.']

['Fondo','Gli eventi normali che assomigliano a quello che cerchi.']
['Background','Ordinary events that look like the one you are searching for.']

['Sigma','Misura quanto un picco è improbabile per caso. A 5 sigma i fisici dicono «scoperta».']
['Sigma','It measures how unlikely a peak is to appear by chance. At 5 sigma physicists say “discovery”.']

['Bosone','Fotone, gluone, W e Z portano le forze. Il bosone di Higgs è un caso a parte: viene dal campo che dà la massa.']
['Boson','Photon, gluon, W and Z carry the forces. The Higgs boson is a special case: it comes from the field that gives mass.']

['Generazione','Un gruppo di due quark e due leptoni. Ce ne sono tre, sempre più pesanti; i neutrini restano leggerissimi.']
['Generation','A group of two quarks and two leptons. There are three, heavier and heavier; neutrinos stay extremely light.']

['Campo di Higgs','Riempie tutto lo spazio. Le particelle elementari che ci interagiscono hanno massa.']
['Higgs field','It fills all of space. The elementary particles that interact with it have mass.']

e:['elettrone','elettroni'],f:['fotone','fotoni'],m:['muone','muoni'],j:['getto','getti'],v:['V','V'],x:['tau','tau'],n:['neutrino','neutrini']
e:['electron','electrons'],f:['photon','photons'],m:['muon','muons'],j:['jet','jets'],v:['V','Vs'],x:['tau','taus'],n:['neutrino','neutrinos']

?'positrone':
?'positron':

`Evento cercato<b>
`Wanted event<b>

avanti=(t='Avanti')
avanti=(t='Next')

(k==='v'?'una ':'un ')
(k==='e'?'an ':'a ')

.join(', ')+' e '+v.at(-1)
.join(', ')+' and '+v.at(-1)

R('Famiglia',
R('Family',

R('Generazione',
R('Generation',

R('Forza',
R('Force',

R('Carica elettrica',
R('Electric charge',

R('Massa',
R('Mass',

R('Vita media',
R('Lifetime',

R('Scoperta',
R('Discovery',

'Ingrandito '+(z<3?Math.round(10**z)+' volte':z<6?'migliaia di volte':z<9?'milioni di volte':z<12?'miliardi di volte':'migliaia di miliardi di volte')
'Magnified '+(z<3?Math.round(10**z)+' times':z<6?'thousands of times':z<9?'millions of times':z<12?'billions of times':'trillions of times')

pulsante('Tieni premuto')});motore
pulsante('Press and hold')});motore

Prova a staccarne uno
Try to pull one out

Costruisci un protone
Build a proton

'Energia della molla'
'Energy in the spring'

scritta(c,'Protone'
scritta(c,'Proton'

scritta(c,'Mesone'
scritta(c,'Meson'

pulsante('Tira')
pulsante('Pull')

'Carica '+(v>0
'Charge '+(v>0

'Riprova'
'Try again'

Aggiungi un elettrone
Add an electron

E gli altri 117?
And the other 117?

toLocaleString('it-IT'
toLocaleString('en-GB'

es=p?'Perfetto!':'Bene!'
es=p?'Perfect!':'Good!'

'Troppo presto':'Troppo tardi'
'Too early':'Too late'

'Spingi'
'Push'

'Centrati!'
'Bullseye!'

'Si sono mancati'
'They missed'

pulsante('Scontra'
pulsante('Collide'

tasto('Scontra'
tasto('Collide'

scritta(c,'Elettrone'
scritta(c,'Electron'

scritta(c,'Positrone'
scritta(c,'Positron'

scritta(c,'Carica −1'
scritta(c,'Charge −1'

scritta(c,'Carica +1'
scritta(c,'Charge +1'

'MeV per fascio'
'MeV per beam'

'GeV per fascio'
'GeV per beam'

Conosci il fotone
Meet the photon

'Tracciatore'],[
'Tracker'],[

'Calorimetro|elettromagnetico'
'Electromagnetic|calorimeter'

'Calorimetro|adronico'
'Hadronic|calorimeter'

'Camere|per muoni'
'Muon|chambers'

'Via!'
'Go!'

'Ora indovina':'Avanti'
'Now guess':'Next'

'La prossima':'Fatto'
'Next one':'Done'

Conosci il muone
Meet the muon

Cerca la V
Look for the V

Controlla il punto
Check the point

Muovi il mirino con le frecce della tastiera, oppure tocca la foto.
Move the crosshair with the arrow keys, or tap the photo.

'La prossima foto':'Che cos’era?'
'Next photo':'What was it?'

Conosci lo strange
Meet the strange quark

['Scarta',0,
['Discard',0,

['Salva',1]
['Save',1]

`Tempo scaduto! ${ok?'Era quello cercato: ':'Per fortuna era da scartare: '}${conta(ev)}.`
`Time is up! ${ok?'It was the wanted one: ':'Luckily it was one to discard: '}${conta(ev)}.`

avanti('Il prossimo')
avanti('Next one')

<b>Salvato!</b>
<b>Saved!</b>

avanti('Scontra i fasci')
avanti('Collide the beams')

Con il muone nasce il neutrino muonico.
With the muon comes the muon neutrino.

Con il tau nasce il neutrino tauonico.
With the tau comes the tau neutrino.

Conoscili tutti
Meet them all

const b=pulsante('Tieni premuto')
const b=pulsante('Hold')

uni:'chilometri'
uni:'kilometres'

Accendi l’LHC
Switch on the LHC

'Due fotoni e nient’altro'
'Two photons and nothing else'

Due <b>fotoni</b>: energia diventata luce.
Two <b>photons</b>: energy turned into light.

Una coppia di <b>muoni</b>.
A pair of <b>muons</b>.

Due V: qui dentro ci sono quark <b>strange</b>.
Two Vs: there are <b>strange</b> quarks in here.

La J/ψ: un quark <b>charm</b> e il suo antiquark, decaduti in due muoni.
The J/ψ: a <b>charm</b> quark and its antiquark, decayed into two muons.

Una coppia di <b>tau</b>: uno è decaduto in un elettrone, l’altro in un muone, con i loro neutrini.
A pair of <b>taus</b>: one decayed into an electron, the other into a muon, with their neutrinos.

La Upsilon: un quark <b>bottom</b> e il suo antiquark, decaduti in due muoni.
The Upsilon: a <b>bottom</b> quark and its antiquark, decayed into two muons.

Tre getti: quark, antiquark e <b>gluone</b>.
Three jets: quark, antiquark and <b>gluon</b>.

Un <b>bosone W</b>, decaduto in un elettrone e un neutrino.
A <b>W boson</b>, decayed into an electron and a neutrino.

Un <b>bosone Z</b>, decaduto in un elettrone e un positrone.
A <b>Z boson</b>, decayed into an electron and a positron.

Un <b>bosone di Higgs</b>, decaduto in due fotoni! È rarissimo: qui è molto più facile che al CERN.
A <b>Higgs boson</b>, decayed into two photons! It is extremely rare: here it is much easier than at CERN.

Una coppia di quark <b>top</b>: quattro getti, un muone e un neutrino.
A pair of <b>top</b> quarks: four jets, a muon and a neutrino.

'Energia: '+(E<1
'Energy: '+(E<1

'Un elettrone e un muone'
'An electron and a muon'

Conosci il tau
Meet the tau

sv.f.length+' su 17'
sv.f.length+' of 17'

p.n.replace(/^(Quark|Bosone) (di )?/,'')
p.n.replace(/ (quark|boson)$/,'')

`${p.n}, da trovare nella missione ${p.m}`
`${p.n}, to be found in mission ${p.m}`

['Prima','Seconda','Terza','','Forze','Higgs']
['First','Second','Third','','Forces','Higgs']

'Ancora da trovare'
'Not found yet'

`Particella 18: ${n}`:'Particella 18, ancora da trovare'
`Particle 18: ${n}`:'Particle 18, not found yet'

:'Missione '+p.m
:'Mission '+p.m

'Ancora senza nome'
'No name yet'

'Scoperta da '+esc(c)
'Discovered by '+esc(c)

['Collisioni libere','Scegli tu l’energia'
['Free collisions','You choose the energy'

hidden>Aiuto</button>
hidden>Help</button>

Come si costruisce il mondo
How the world is built

Ogni creatura ha un lavoro. Insieme fanno tutto quello che vedi, e anche te.
Every creature has a job. Together they make everything you see, and you too.

I gluoni incollano i quark: ecco un protone
Gluons glue quarks together: here is a proton

Protoni e neutroni si stringono: ecco un nucleo
Protons and neutrons huddle up: here is a nucleus

Arrivano gli elettroni: ecco un atomo
The electrons arrive: here is an atom

Gli atomi si uniscono: acqua, sassi, gatti, tu
Atoms join up: water, stones, cats, you

Costruiscilo tu
Build it yourself

R('Nella materia',
R('In matter',

Con down costruisco protoni e neutroni, cioè il cuore di ogni atomo.
With down I build protons and neutrons, the heart of every atom.

Con up costruisco protoni e neutroni, cioè il cuore di ogni atomo.
With up I build protons and neutrons, the heart of every atom.

Giro attorno al nucleo e aiuto gli atomi a unirsi, per esempio nell’acqua.
I go round the nucleus and help atoms join up, for example in water.

Sono la colla: tengo insieme i quark, i protoni e i neutroni.
I am the glue: I hold quarks, protons and neutrons together.

Porto la forza elettrica, che tiene gli elettroni vicini al nucleo. E faccio la luce.
I carry the electric force, which keeps electrons close to the nucleus. And I make light.

Vengo dal campo che dà massa a elettroni e quark. Senza, non ci sarebbero atomi.
I come from the field that gives mass to electrons and quarks. Without it, there would be no atoms.

Trasformo i protoni in neutroni dentro il Sole, e così il Sole ci scalda.
I turn protons into neutrons inside the Sun, and that is how the Sun keeps us warm.

Faccio rimbalzare i neutrini sulla materia. Nelle cose di tutti i giorni non mi noti.
I make neutrinos bounce off matter. In everyday things you do not notice me.

Non costruisco niente: nasco nel Sole e attraverso tutto, anche te.
I do not build anything: I am born in the Sun and I go through everything, even you.

Non costruisco niente: passo attraverso la materia quasi senza toccarla.
I do not build anything: I pass through matter almost without touching it.

Non costruisco niente: sono il fantasma più difficile da vedere.
I do not build anything: I am the hardest ghost to see.

Non sto negli atomi: sono un cugino pesante dell’elettrone e duro un attimo.
I am not in atoms: I am a heavy cousin of the electron and I last a moment.

Non sto negli atomi: sono il cugino più pesante dell’elettrone e sparisco subito.
I am not in atoms: I am the electron’s heaviest cousin and I vanish at once.

Non sto negli atomi: sono un cugino pesante di up e duro pochissimo.
I am not in atoms: I am a heavy cousin of up and I last a very short time.

Non sto negli atomi: sono il cugino più pesante di up e sparisco subito.
I am not in atoms: I am up’s heaviest cousin and I vanish at once.

Non sto negli atomi: sono un cugino pesante di down e duro pochissimo.
I am not in atoms: I am a heavy cousin of down and I last a very short time.

Non sto negli atomi: sono il cugino più pesante di down e duro pochissimo.
I am not in atoms: I am down’s heaviest cousin and I last a very short time.

Di che cosa è fatto un anello d’oro? <b>Tieni premuto il pulsante</b> per entrarci dentro.
What is a gold ring made of? <b>Press and hold the button</b> to go inside.

Sembra ancora oro liscio. Continua a premere.
It still looks like smooth gold. Keep holding.

Ecco gli <b>atomi</b>: palline tutte uguali. L’oro è fatto solo di queste.
Here are the <b>atoms</b>: little balls, all the same. Gold is made only of these.

Siamo dentro un atomo. I puntini che girano sono <b>elettroni</b>. In mezzo c’è tanto vuoto, e un <b>nucleo</b> piccolissimo. Continua!
We are inside an atom. The whirling dots are <b>electrons</b>. In between there is lots of empty space, and a tiny <b>nucleus</b>. Keep going!

Ecco il <b>nucleo</b>: protoni arancioni e neutroni lilla, tutti stretti.
Here is the <b>nucleus</b>: orange protons and lilac neutrons, all squeezed together.

Dentro un protone ci sono tre creature: due <b>up</b> e un <b>down</b>. Si chiamano [[qua|quark]].
Inside a proton there are three creatures: two <b>ups</b> and one <b>down</b>. They are called [[qua|quarks]].

Crac! L’energia della molla è diventata <b>due quark nuovi</b>. Ora il protone è di nuovo intero e il quark che tiravi ha già un compagno: un quark non resta mai solo.
Snap! The energy in the spring became <b>two new quarks</b>. Now the proton is whole again and the quark you were pulling already has a friend: a quark is never left alone.

I quark sono legati da molle: sono i [[glu|gluoni]]. <b>Tieni premuto «Tira»</b> e prova a portarne via uno.
Quarks are tied by springs: they are [[glu|gluons]]. <b>Press and hold “Pull”</b> and try to take one away.

Costruisci un <b>protone</b>. La ricetta: <b>due up e un down</b>. Toccali qui sotto.
Build a <b>proton</b>. The recipe: <b>two ups and one down</b>. Tap them below.

Ora un <b>neutrone</b>. La ricetta cambia: <b>un up e due down</b>.
Now a <b>neutron</b>. The recipe changes: <b>one up and two downs</b>.

Un protone! La sua carica elettrica è +1.
A proton! Its electric charge is +1.

Un neutrone! La sua carica è zero. Per fare un atomo manca chi gira attorno: l’<b>elettrone</b>.
A neutron! Its charge is zero. To make an atom we still need someone to go round it: the <b>electron</b>.

Un protone al centro, un elettrone che gira: hai fatto un <b>atomo di idrogeno</b>, il più semplice di tutti.
A proton in the middle, an electron going round: you made a <b>hydrogen atom</b>, the simplest of all.

Oro, ferro, ossigeno: cambia solo quanti pezzi metti. <b>Tutti i 118 elementi</b> si fanno con up, down ed elettroni, tenuti insieme dai gluoni e dalla forza elettrica.
Gold, iron, oxygen: only the number of pieces changes. <b>All 118 elements</b> are made of ups, downs and electrons, held together by gluons and the electric force.

Tre up fanno una particella che si rompe subito. Ci serve '
Three ups make a particle that breaks at once. We need '

Tre down fanno una particella che si rompe subito. Ci serve '
Three downs make a particle that breaks at once. We need '

Bello, ma questo è un altro protone. Ci serve '
Nice, but this is another proton. We need '

Bello, ma questo è un neutrone. Ci serve '
Nice, but this is a neutron. We need '

'un protone: due up e un down'
'a proton: two ups and one down'

'un neutrone: un up e due down'
'a neutron: one up and two downs'

'Ora!'
'Now!'

fuori?'Premi!':preme?'Così!':'Scappano…'
fuori?'Press!':preme?'Good!':'Escaping…'

'Accendi i magneti'
'Magnets on'

L’elettrone ha un gemello al contrario: il <b>positrone</b>. Sono uguali, ma la carica è opposta. Il gemello è fatto di [[ant|antimateria]]. Che succede se si toccano?
The electron has an opposite twin: the <b>positron</b>. They are the same, but the charge is opposite. The twin is made of [[ant|antimatter]]. What happens if they touch?

Corrono fortissimo. Guarda al rallentatore…
They are running super fast. Watch in slow motion…

Spariti! La loro energia è diventata luce: <b>due fotoni</b>. I fisici dicono che si sono [[ann|annichilati]]. Il primo anello così si chiamava AdA e nacque a Frascati, vicino a Roma.
Gone! Their energy became light: <b>two photons</b>. Physicists say they [[ann|annihilated]]. The first ring like this was called AdA and was born in Frascati, near Rome.

Lascia i puntini rossi e si ferma nello <b>strato giallo</b>.
It leaves red dots and stops in the <b>yellow layer</b>.

<b>Niente puntini</b>, poi si ferma nello <b>strato giallo</b>.
<b>No dots</b>, then it stops in the <b>yellow layer</b>.

Lascia i puntini rossi e si ferma nello <b>strato arancione</b>.
It leaves red dots and stops in the <b>orange layer</b>.

Attraversa tutto e arriva <b>fino al viola</b>.
It goes through everything and reaches <b>the purple</b>.

Chi è passato? Guarda <b>se ci sono i puntini</b> e <b>in che colore si ferma</b>.
Who went by? Look <b>for dots</b> and <b>at the colour where it stops</b>.

`Non è lui. <b>
`Not this one. <b>

 Guarda di nuovo.`
 Look again.`

Che occhio! Il <b>muone</b> è quello che arriva più lontano. Ne piovono dal cielo: uno attraversa la tua mano circa ogni secondo, e non senti niente.
Sharp eyes! The <b>muon</b> is the one that goes furthest. They rain from the sky: one passes through your hand about every second, and you feel nothing.

Questa è una foto famosa, pubblicata nel 1947 e rifatta da noi. Nella [[neb|camera a nebbia]] le particelle lasciano una scia, come gli aerei nel cielo. <b>Una scia è strana: ha la forma di una V sdraiata.</b>
This is a famous photo, published in 1947 and redrawn by us. In a [[neb|cloud chamber]] particles leave a trail, like planes in the sky. <b>One trail is odd: it looks like a V lying down.</b>

Trovata! Da sinistra arrivava una particella invisibile. Lì si è rotta in due, e i due pezzi hanno lasciato la V. Si dice che è [[dec|decaduta]].
Found it! An invisible particle was coming from the left. There it broke in two, and the two pieces left the V. We say it [[dec|decayed]].

Esatto! Un pezzo curva in su e l’altro in giù: hanno cariche opposte, e un magnete li piega da parti diverse.
Exactly! One piece bends up and the other down: they have opposite charges, and a magnet bends them different ways.

Ancora lei! Vive meno di un battito di ciglia, ma per una particella così è tantissimo.
That one again! It lives less than the blink of an eye, but for a particle like this that is ages.

Un’altra foto, con più scie. <b>Tocca la punta della V.</b>
Another photo, with more trails. <b>Tap the tip of the V.</b>

La V sdraiata sembra un becco aperto: &lt;. <b>Tocca la sua punta</b>, dove le due scie si uniscono.
The lying V looks like an open beak: &lt;. <b>Tap its tip</b>, where the two trails meet.

Guarda la manina: la punta della V è lì. <b>Toccala.</b>
Look at the little hand: the tip of the V is there. <b>Tap it.</b>

Qui no. Le righe lunghe che attraversano tutta la foto non contano: cerca la punta della V.
Not here. The long lines that cross the whole photo do not count: look for the tip of the V.

I fisici non capivano perché durasse tanto e dissero: «che strana!». Dentro c’era un quark nuovo, lo <b>strange</b>.
Physicists could not see why it lasted so long and said: “how strange!”. Inside there was a new quark, the <b>strange</b> quark.

avanti('Via!')
avanti('Go!')

'Ora i nomi non ci sono più: guarda le forme. '
'Now the names are gone: look at the shapes. '

Giusto: questo non ci serve, via.
Right: we do not need this one, off it goes.

`Questo era da scartare: ci sono ${conta(ev)}. Noi cerchiamo ${cerca[0].toLowerCase()+cerca.slice(1)}.`:`Questo era da salvare! Ci sono proprio ${conta(ev)}.`
`This one was to discard: it has ${conta(ev)}. We are looking for ${cerca[0].toLowerCase()+cerca.slice(1)}.`:`This one was to save! It has exactly ${conta(ev)}.`

Ci sono troppi scontri per tenerli tutti: bisogna scegliere. Chi sceglie si chiama [[tri|trigger]], e oggi sei tu! Cerchiamo questa foto: <b>un elettrone</b> (riga corta) e <b>un muone</b> (riga lunga, arriva al viola).
There are too many collisions to keep them all: someone has to choose. The chooser is called the [[tri|trigger]], and today it is you! We want this picture: <b>one electron</b> (short line) and <b>one muon</b> (long line, reaches the purple).

Ci sono <b>solo un elettrone e un muone</b>? Salva. C’è altro? Scarta.
Is there <b>only one electron and one muon</b>? Save. Anything else? Discard.

Sai chi c’era dietro? Due <b>tau</b>! Si sono rotti subito: uno è diventato un elettrone, l’altro un muone. Il resto se lo sono portato via i neutrini, invisibili.
Guess who was behind it? Two <b>taus</b>! They broke at once: one became an electron, the other a muon. The invisible neutrinos carried off the rest.

Getti trovati: <b>${sel.length}</b>. Ce ne sono altri?
Jets found: <b>${sel.length}</b>. Are there any more?

Qui è vuoto. Tocca dove le righe vanno tutte insieme, come uno spruzzo.
It is empty here. Tap where the lines all go together, like a spray.

Quando un quark scappa veloce diventa uno <b>spruzzo</b> di particelle, come l’acqua dal tubo. Si chiama [[jet|getto]]. La colonna arancione dice quanto è forte.
When a quark shoots away it becomes a <b>spray</b> of particles, like water from a hose. It is called a [[jet|jet]]. The orange column shows how strong it is.

Cerca i getti
Find the jets

Tocca con le frecce
Tap with the arrows

<b>Tocca ogni spruzzo.</b> Quanti ne trovi?
<b>Tap every spray.</b> How many can you find?

Due getti, uno di qua e uno di là: erano un <b>quark</b> e un <b>antiquark</b>. Succede quasi sempre così.
Two jets, one each way: they were a <b>quark</b> and an <b>antiquark</b>. That is how it almost always goes.

avanti('Il prossimo scontro')
avanti('Next collision')

Tre getti! Il terzo è nato da un <b>gluone</b>, di solito il più debole. <b>Tocca la colonna più corta.</b>
Three jets! The third came from a <b>gluon</b>, usually the weakest. <b>Tap the shortest column.</b>

Di nuovo tre. Dov’è il gluone? <b>Tocca la colonna più corta.</b>
Three again. Where is the gluon? <b>Tap the shortest column.</b>

Non questo: cerca la colonna arancione <b>più corta</b>.
Not this one: look for the <b>shortest</b> orange column.

Eccolo: il <b>gluone</b>! È la colla che tiene insieme i quark. I tre getti sono stati la prima prova diretta che esiste.
There it is: the <b>gluon</b>! It is the glue that holds quarks together. The three jets were the first direct proof that it exists.

'Il prossimo scontro':'Conosci il gluone'
'Next collision':'Meet the gluon'

Più i protoni corrono, più <b>scappano verso fuori</b>, come te su una giostra. I magneti, detti [[dip|dipoli]], li tirano dentro. <b>Tieni premuto quando scappano.</b>
The faster protons run, the more they <b>escape outwards</b>, like you on a merry-go-round. The magnets, called [[dip|dipoles]], pull them in. <b>Press and hold when they escape.</b>

Non ancora: la pallina è rossa. Porta il fantasma <b>dalla parte opposta</b> alle frecce colorate.
Not yet: the ball is red. Take the ghost to <b>the opposite side</b> from the coloured arrows.

Dopo uno scontro c’è una regola: <b>le frecce devono pareggiare</b>, come in un tiro alla fune finito pari. Se da una parte manca qualcosa, è scappato un <b>neutrino</b>: è invisibile, come un fantasma! [[pt|Perché pareggiano?]]
After a collision there is a rule: <b>the arrows must balance</b>, like a tug of war that ends in a draw. If something is missing on one side, a <b>neutrino</b> slipped away: it is invisible, like a ghost! [[pt|Why do they balance?]]

Da una parte c’è un elettrone, dall’altra niente: manca un fantasma! <b>Trascinalo dalla parte opposta</b>, finché la pallina diventa verde.
On one side there is an electron, on the other nothing: a ghost is missing! <b>Drag it to the opposite side</b> until the ball turns green.

Qui le frecce sono due. Dove è scappato il fantasma? <b>Trascinalo finché la pallina diventa verde.</b>
Here there are two arrows. Where did the ghost go? <b>Drag it until the ball turns green.</b>

L’ultimo. I fisici la chiamano [[mis|energia mancante]]. <b>Trascina il fantasma</b> finché la pallina diventa verde.
The last one. Physicists call it [[mis|missing energy]]. <b>Drag the ghost</b> until the ball turns green.

È scappato di qui
It escaped this way

`<b>Trovato!</b> Ora è tutto pari. ${dopo}`
`<b>Got it!</b> Now it all balances. ${dopo}`

Tre fantasmi diversi, uno per ogni compagno. E tutti nati dalla stessa creatura, che si era appena rotta: il <b>bosone W</b>.
Three different ghosts, one for each partner. And all born from the same creature, which had just broken: the <b>W boson</b>.

Guarda, è cresciuta una <b>montagnola</b>! <b>Toccala.</b>
Look, a <b>little hill</b> has grown! <b>Tap it.</b>

Questa montagnola l’hai già trovata. Cercane un’altra.
You have already found this hill. Look for another one.

`È una <b>scoperta</b>! ${testi[p.id]} Sicurezza: <b>${n} [[sig|sigma]]</b>, ne bastano 5.`
`It is a <b>discovery</b>! ${testi[p.id]} Certainty: <b>${n} [[sig|sigma]]</b>, and 5 is enough.`

avanti('Festeggia!')
avanti('Celebrate!')

Qui forse cresce qualcosa, ma è presto: potrebbe essere un caso. <b>Tieni premuto</b> per fare altri scontri.
Something may be growing here, but it is early: it could be chance. <b>Press and hold</b> to make more collisions.

Qui è piatto. <b>Tieni premuto</b> finché spunta una montagnola, poi toccala.
It is flat here. <b>Press and hold</b> until a little hill pops up, then tap it.

tastiera('Controlla'
tastiera('Check'

tastiera('Controlla il punto'
tastiera('Check the point'

Sposta la linea con le frecce della tastiera, poi premi di nuovo.
Move the line with the arrow keys, then press again.

scritta(c,'scontri'
scritta(c,'collisions'

'Massa, in GeV'
'Mass, in GeV'

Due muoni sono i pezzi di una creatura che si è rotta. Mettendo insieme i pezzi si calcola <b>quanto era pesante</b>: è la [[inv|massa invariante]].
Two muons are the pieces of a creature that broke. Put the pieces together and you can work out <b>how heavy it was</b>: that is the [[inv|invariant mass]].

Ogni scontro aggiunge un mattoncino al suo peso. Dove c’è una creatura, i mattoncini si ammucchiano. <b>Tieni premuto</b> e cerca tre montagnole!
Every collision adds a little brick at its weight. Where there is a creature, the bricks pile up. <b>Press and hold</b> and look for three little hills!

Qui c’è il quark <b>charm</b>, in coppia con il suo gemello di antimateria.
Here is the <b>charm</b> quark, paired with its antimatter twin.

Qui c’è il quark <b>bottom</b>, in coppia con il suo gemello di antimateria.
Here is the <b>bottom</b> quark, paired with its antimatter twin.

Questo è il <b>bosone Z</b>.
This is the <b>Z boson</b>.

'Peso: '
'Weight: '

`No, così ${val()>MTOP?'pesa troppo':'pesa troppo poco'}. Non era lui l’intruso: <b>provane un altro</b>.`
`No, now ${val()>MTOP?'it weighs too much':'it weighs too little'}. That was not the intruder: <b>try another one</b>.`

tasto('Togli '
tasto('Remove '

Il quark <b>top</b> si rompe subito in <b>tre getti</b>. Ma qui i getti sono quattro: c’è un <b>intruso</b>!
The <b>top</b> quark breaks at once into <b>three jets</b>. But here there are four: there is an <b>intruder</b>!

Trova l’intruso
Find the intruder

<b>Tocca il getto da togliere.</b> Se è quello giusto, la pallina viola va nella zona verde: 173, il peso del top.
<b>Tap the jet to remove.</b> If you are right, the purple ball goes into the green zone: 173, the weight of the top.

Preso! Con i tre getti giusti si ricostruisce il <b>top</b>, come un vaso rotto.
Got it! With the right three jets you can rebuild the <b>top</b>, like a broken vase.

Un altro top! Pesa quasi come un intero atomo d’oro, ma è più piccolo di un protone.
Another top! It weighs almost as much as a whole gold atom, but it is smaller than a proton.

Tre su tre! Nel 1995 ne bastarono poche decine per annunciare la scoperta.
Three out of three! In 1995 a few dozen were enough to announce the discovery.

'Il prossimo scontro':'Conosci il top'
'Next collision':'Meet the top quark'

Questo è l’<b>LHC</b>, un anello lungo 27 chilometri sotto terra. Il piano: far correre i protoni, farli scontrare e cercare l’<b>Higgs</b> fra i pezzi. Sono cinque passi.
This is the <b>LHC</b>, a 27 kilometre ring underground. The plan: make protons run, make them collide and look for the <b>Higgs</b> among the pieces. Five steps.

<b>Passo 1: falli correre.</b> Premi «Spingi» quando vedi «Ora!»
<b>Step 1: make them run.</b> Press “Push” when you see “Now!”

<b>Passo 2: tienili nell’anello.</b> Più energia hanno, più scappano verso fuori. <b>Tieni premuto</b> per accendere i magneti, i [[dip|dipoli]], finché il cerchio si riempie.
<b>Step 2: keep them in the ring.</b> The more energy they have, the more they escape outwards. <b>Press and hold</b> to switch on the magnets, the [[dip|dipoles]], until the circle fills up.

<b>Passo 3: falli scontrare.</b> Premi quando sono uno sopra l’altro e vedi «Ora!»
<b>Step 3: make them collide.</b> Press when they are on top of each other and you see “Now!”

<b>Passo 4: cerca gli indizi.</b> L’Higgs si rompe subito. A volte diventa <b>due fotoni</b>: due macchie arancioni nel giallo, senza nessuna riga.
<b>Step 4: look for clues.</b> The Higgs breaks at once. Sometimes it becomes <b>two photons</b>: two orange spots in the yellow, with no lines at all.

Ci sono <b>solo due fotoni</b>, senza righe? Salva. C’è altro? Scarta.
Are there <b>only two photons</b>, with no lines? Save. Anything else? Discard.

Due fotoni possono nascere anche per caso. Per essere sicuri servono tanti scontri: se c’è l’Higgs, i mattoncini si ammucchiano.
Two photons can also appear by chance. To be sure you need lots of collisions: if the Higgs is there, the bricks pile up.

fine:'Ultimo passo'
fine:'Last step'

<b>Passo 5: trova l’Higgs!</b> Tieni premuto per fare tantissimi scontri. Quando cresce una montagnola, <b>toccala</b>.
<b>Step 5: find the Higgs!</b> Press and hold to make loads of collisions. When a little hill grows, <b>tap it</b>.

È il <b>bosone di Higgs</b>! I fisici lo aspettavano da 48 anni.
It is the <b>Higgs boson</b>! Physicists waited 48 years for it.

Scegli l’energia e premi «Scontra». Con più energia possono nascere creature <b>più pesanti</b>: lo dice la formula di Einstein, E = mc².
Choose the energy and press “Collide”. With more energy, <b>heavier</b> creatures can be born: Einstein’s formula says so, E = mc².

Due up e un down vogliono fare un protone, ma ognuno va per conto suo. <b>Chi li tiene insieme?</b>
Two ups and a down want to make a proton, but each goes its own way. <b>Who holds them together?</b>

Il <b>gluone</b> è la colla! Lega i tre quark e nasce un <b>protone</b>. E tiene vicini anche protoni e neutroni: così si fa il nucleo.
The <b>gluon</b> is the glue! It ties the three quarks and a <b>proton</b> is born. It also keeps protons and neutrons close: that makes the nucleus.

Ecco un nucleo: due protoni e due neutroni. Per fare un atomo, <b>chi deve girargli attorno?</b>
Here is a nucleus: two protons and two neutrons. To make an atom, <b>who has to go round it?</b>

Gli <b>elettroni</b>! Ora è un atomo di <b>elio</b>, il gas dei palloncini che volano.
The <b>electrons</b>! Now it is an atom of <b>helium</b>, the gas in floating balloons.

Gli elettroni sono veloci. <b>Chi li tiene vicini al nucleo?</b> È la stessa creatura che fa la luce.
Electrons are fast. <b>Who keeps them close to the nucleus?</b> It is the same creature that makes light.

Il <b>fotone</b> porta la forza elettrica: i protoni e gli elettroni si attirano, e l’atomo resta insieme.
The <b>photon</b> carries the electric force: protons and electrons attract each other, and the atom stays together.

Se gli elettroni non avessero massa, scapperebbero alla velocità della luce: niente atomi! <b>Da chi viene la loro massa?</b>
If electrons had no mass, they would fly off at the speed of light: no atoms! <b>Who does their mass come from?</b>

Dal [[cam|campo di Higgs]]: riempie lo spazio come neve. Gli elettroni ci affondano un po’, prendono massa e restano nell’atomo.
From the [[cam|Higgs field]]: it fills space like snow. Electrons sink in a little, get mass and stay in the atom.

Nel Sole i protoni si uniscono e fanno luce e calore. Prima però un protone deve diventare un neutrone. <b>Chi lo trasforma?</b>
In the Sun, protons join up and make light and heat. But first a proton has to become a neutron. <b>Who transforms it?</b>

Il <b>bosone W</b>! Cambia un up in un down. Così il Sole resta acceso, e scappa via anche un <b>neutrino</b>.
The <b>W boson</b>! It changes an up into a down. That keeps the Sun shining, and a <b>neutrino</b> slips away too.

`Non è questa creatura. Lei dice: «${PZ[r].mat}» <b>Chi altro può essere?</b>`
`Not this creature. It says: “${PZ[r].mat}” <b>Who else could it be?</b>`

Gli atomi si uniscono tra loro: due di <b>idrogeno</b> e uno di <b>ossigeno</b> fanno l’<b>acqua</b>. Con altri atomi si fanno sassi, gatti, gelati e anche te!
Atoms join up with each other: two <b>hydrogens</b> and one <b>oxygen</b> make <b>water</b>. Other atoms make stones, cats, ice cream and even you!

E gli altri dello zoo?
And the rest of the zoo?

Queste creature sono <b>cugine più pesanti</b>: durano un attimo e poi si trasformano in quelle leggere. Subito dopo il Big Bang erano dappertutto. Oggi nascono negli scontri.
These creatures are <b>heavier cousins</b>: they last a moment and then turn into the light ones. Right after the Big Bang they were everywhere. Today they are born in collisions.

Torna allo zoo
Back to the zoo

['La squadra della materia','Chi fa che cosa?'
['The matter team','Who does what?'

aria-label="Musica"
aria-label="Music"

<span>Musica</span>
<span>Music</span>

aria-label="Suoni"
aria-label="Sounds"

<span>Suoni</span>
<span>Sounds</span>

Come è nato il mondo
How the world was born

Dal Big Bang fino a te, in otto passi. I primi elementi sono nati in pochi minuti, gli altri nelle stelle.
From the Big Bang to you, in eight steps. The first elements were born in a few minutes, the others in the stars.

Guarda nascere l’universo
Watch the universe begin

Sono le stesse che si usano al CERN. Guarda la figura, poi leggi.
They are the same ones used at CERN. Look at the picture, then read.

aria-label="Che cosa vuoi cambiare"
aria-label="What do you want to change"

aria-label="Scelte"
aria-label="Choices"

Sorprendimi
Surprise me

'Il raggio misterioso'
'The mystery ray'

'Due lampi'
'Two flashes'

'13,8 miliardi di anni fa','Il Big Bang','L’universo comincia caldissimo. Dentro c’è una zuppa di tutte le creature dello zoo.'
'13.8 billion years ago','The Big Bang','The universe begins incredibly hot. Inside is a soup of all the creatures in the zoo.'

'Una frazione di secondo dopo','I quark si abbracciano','Si raffredda un po’ e i quark si uniscono a tre a tre: ecco protoni e neutroni.'
'A split second later','The quarks hug','It cools down a little and the quarks join up in threes: here are protons and neutrons.'

'Nei primi minuti','I primi nuclei','Protoni e neutroni si stringono: nasce l’elio, con un pizzico di litio. I protoni rimasti soli sono idrogeno.'
'In the first minutes','The first nuclei','Protons and neutrons squeeze together: helium is born, with a pinch of lithium. The protons left alone are hydrogen.'

'380.000 anni dopo','I primi atomi','Gli elettroni si fermano attorno ai nuclei. La nebbia sparisce e la luce parte.'
'380,000 years later','The first atoms','Electrons settle around the nuclei. The fog clears and light sets off.'

'Oltre 100 milioni di anni dopo','Le prime stelle','La gravità raduna il gas, che si stringe e si accende.'
'Over 100 million years later','The first stars','Gravity gathers the gas, which squeezes together and lights up.'

'Quando muoiono le stelle','Nuovi elementi','Le stelle grandi fabbricano carbonio, ossigeno e ferro. Quando esplodono li spargono nello spazio.'
'When stars die','New elements','Big stars make carbon, oxygen and iron. When they explode they scatter them through space.'

'Circa 4,6 miliardi di anni fa','Il Sole e la Terra','Da una nuvola di gas e polvere di stelle nascono il Sole, la Terra e gli altri pianeti.'
'About 4.6 billion years ago','The Sun and the Earth','The Sun, the Earth and the other planets are born from a cloud of gas and stardust.'

'Oggi','Tu','L’idrogeno che hai dentro viene dal Big Bang, quasi tutto il resto dalle stelle.'
'Today','You','The hydrogen inside you comes from the Big Bang, almost everything else from the stars.'

['f','Corpo'
['f','Body'

['c','Colore'
['c','Colour'

['p','Pelle'
['p','Skin'

['o','Occhi'
['o','Eyes'

['e','Sguardo'
['e','Look'

['b','Bocca'
['b','Mouth'

['t','Testa'
['t','Head'

['z','Zampe'
['z','Legs'

['a','Accessori'
['a','Extras'

'Massa',['Più leggera di un elettrone','Come un protone','Come un atomo d’oro','Più pesante del top']
'Mass',['Lighter than an electron','Like a proton','Like a gold atom','Heavier than the top']

['q','Carica'
['q','Charge'

'Superpotere',['Tiene insieme le galassie','Attraversa i muri','Rimbalza sulla luce','Diventa invisibile','Balla quando è felice','Fa ridere gli elettroni']
'Superpower',['Holds galaxies together','Walks through walls','Bounces off light','Turns invisible','Dances when happy','Makes electrons laugh']

Nel 1897 il fisico Thomson studia un raggio misterioso dentro un tubo di vetro quasi senza aria. Di che cosa è fatto? Proviamo a <b>piegarlo</b>!
In 1897 the physicist Thomson studies a mystery ray inside a glass tube with almost no air. What is it made of? Let’s try to <b>bend</b> it!

Accendi il raggio
Switch on the ray

Un altro bersaglio. <b>Porta il raggio sulla stella.</b>
Another target. <b>Bring the ray to the star.</b>

<b>Trascina il dito su e giù</b> sul disegno: il raggio si piega. Portalo sulla stella.
<b>Drag your finger up and down</b> on the picture: the ray bends. Bring it to the star.

Guarda bene: il raggio si piega sempre verso la piastra con il segno <b>+</b>. Il + attira chi ha la carica opposta. <b>Che carica ha il raggio?</b>
Look closely: the ray always bends towards the plate with the <b>+</b> sign. The + attracts whatever has the opposite charge. <b>What charge does the ray have?</b>

'Positiva, +'
'Positive, +'

'Negativa, −'
'Negative, −'

'Nessuna'
'None'

Due cariche uguali si respingono: il raggio scapperebbe dal +. <b>E allora?</b>
Two equal charges push each other away: the ray would run from the +. <b>So what is it?</b>

Senza carica andrebbe dritto, e invece si piega. <b>E allora?</b>
With no charge it would go straight, but it bends. <b>So what is it?</b>

Giusto, negativa! Il raggio è fatto di <b>elettroni</b>. Sono leggerissimi: ne servono circa <b>1.836</b> per pesare come un protone. Thomson capì che gli atomi hanno dei pezzi dentro.
Right, negative! The ray is made of <b>electrons</b>. They are super light: it takes about <b>1,836</b> of them to weigh as much as a proton. Thomson realised that atoms have pieces inside.

Conosci l’elettrone
Meet the electron

Qui il lampo è <b>uno solo</b>: non era un neutrino. Cerca dove ne vedi due, giallo e poi azzurro.
There is <b>only one</b> flash here: that was no neutrino. Look for a spot with two, yellow and then blue.

Un reattore nucleare sforna tantissimi <b>neutrini</b>. Sono come fantasmi: attraversano i muri, la Terra e anche te. Come si fa a prenderne uno?
A nuclear reactor churns out loads of <b>neutrinos</b>. They are like ghosts: they go through walls, the Earth and even you. How do you catch one?

Reines e Cowan misero delle vasche d’acqua vicino al reattore. Quasi tutti i fantasmi passano dritti. Ogni tanto però uno <b>urta un protone</b>, e si vedono <b>due lampi</b>.
Reines and Cowan put water tanks near the reactor. Almost all the ghosts go straight through. But every now and then one <b>hits a proton</b>, and you see <b>two flashes</b>.

Guarda la vasca
Watch the tank

Adesso i lampi sono di più. <b>Tocca dove ne vedi due</b>, giallo e poi azzurro.
Now there are more flashes. <b>Tap where you see two</b>, yellow and then blue.

Un lampo solo non conta. <b>Tocca il punto dove ne vedi due</b>: prima giallo, poi azzurro.
A single flash doesn’t count. <b>Tap the spot where you see two</b>: first yellow, then blue.

tastiera('Punto '
tastiera('Spot '

<b>Preso!</b> Il neutrino ha urtato un protone, e sono nati un <b>neutrone</b> e un <b>positrone</b>.
<b>Got it!</b> The neutrino hit a proton, and a <b>neutron</b> and a <b>positron</b> were born.

Un altro! Il lampo giallo lo fa il positrone. Quello azzurro il neutrone, un attimo dopo.
Another one! The positron makes the yellow flash. The neutron makes the blue one, a moment later.

Tre su tre! Nel loro esperimento ne vedevano solo <b>circa tre all’ora</b>.
Three out of three! In their experiment they saw only <b>about three an hour</b>.

'Il prossimo':'Conosci il neutrino'
'Next one':'Meet the neutrino'

'Idrogeno'
'Hydrogen'

'Elio'
'Helium'

'Carbonio'
'Carbon'

'Ossigeno'
'Oxygen'

'Ferro'
'Iron'

'Neutrone'
'Neutron'

'Nucleo di elio'
'Helium nucleus'

tastiera('Particella '
tastiera('Particle '

Torniamo indietro di <b>13,8 miliardi di anni</b>. Niente stelle, niente pianeti, nemmeno gli atomi. <b>Tieni premuto</b> per far cominciare tutto.
Let’s go back <b>13.8 billion years</b>. No stars, no planets, not even atoms. <b>Press and hold</b> to start everything.

Ecco il <b>Big Bang</b>! L’universo è caldissimo e si allarga. Dentro c’è una zuppa con <b>tutte le creature dello zoo</b>, anche quelle pesanti che oggi nascono solo negli scontri.
Here is the <b>Big Bang</b>! The universe is incredibly hot and it spreads out. Inside is a soup with <b>all the creatures in the zoo</b>, even the heavy ones that today are born only in collisions.

Fa troppo caldo: i quark corrono e nessuno sta con nessuno. <b>Tieni premuto</b> per far raffreddare l’universo.
It’s too hot: the quarks rush about and nobody sticks together. <b>Press and hold</b> to cool the universe down.

'Raffredda'
'Cool down'

È passata solo una <b>frazione di secondo</b>. I quark rallentano e i <b>gluoni</b> li incollano a tre a tre: ecco i primi <b>protoni e neutroni</b>!
Only a <b>split second</b> has gone by. The quarks slow down and the <b>gluons</b> glue them together in threes: here are the first <b>protons and neutrons</b>!

Siamo nei <b>primi minuti</b>. Protoni e neutroni si possono unire. <b>Toccali tutti e quattro</b>: due protoni e due neutroni.
We are in the <b>first minutes</b>. Protons and neutrons can join up. <b>Tap all four</b>: two protons and two neutrons.

Hai fatto un <b>nucleo di elio</b>! I protoni rimasti soli sono nuclei di <b>idrogeno</b>. Nasce anche un pizzico di litio. Sono i primi elementi della tavola periodica.
You made a <b>helium nucleus</b>! The protons left alone are <b>hydrogen</b> nuclei. A pinch of lithium is born too. They are the first elements of the periodic table.

Per centinaia di migliaia di anni l’universo è una nebbia luminosa: la luce sbatte contro gli elettroni liberi. <b>Tieni premuto</b> per raffreddare ancora.
For hundreds of thousands of years the universe is a glowing fog: light keeps bumping into the free electrons. <b>Press and hold</b> to cool it some more.

Dopo <b>380.000 anni</b> gli elettroni si fermano attorno ai nuclei: ecco i <b>primi atomi</b>! La nebbia sparisce e i fotoni volano via. Quella luce si vede ancora oggi, con telescopi speciali.
After <b>380,000 years</b> the electrons settle around the nuclei: here are the <b>first atoms</b>! The fog clears and the photons fly away. We can still see that light today, with special telescopes.

Ora è tutto buio, con nuvole di idrogeno e di elio. La <b>gravità</b> le tira insieme piano piano. <b>Tieni premuto</b> per aiutarla.
Now it’s all dark, with clouds of hydrogen and helium. <b>Gravity</b> slowly pulls them together. <b>Press and hold</b> to help it.

'Stringi la nuvola'
'Squeeze the cloud'

Si è accesa una <b>stella</b>! Le prime nacquero forse 100 milioni di anni dopo il Big Bang. Nel centro fa così caldo che i nuclei si uniscono.
A <b>star</b> has lit up! The first ones were born perhaps 100 million years after the Big Bang. The centre is so hot that nuclei join together.

Una stella grande è una <b>fabbrica di elementi</b>: unisce nuclei piccoli e ne fa di più grandi. <b>Tocca «Fondi»</b> e guarda che cosa nasce.
A big star is a <b>factory of elements</b>: it joins small nuclei into bigger ones. <b>Tap “Fuse”</b> and see what is born.

[['Fondi',1]]
[['Fuse',1]]

Dall’idrogeno nasce l’<b>elio</b>. È così che brilla anche il Sole.
Hydrogen turns into <b>helium</b>. That is how the Sun shines too.

Dall’elio nasce il <b>carbonio</b>: serve a tutti gli esseri viventi.
Helium turns into <b>carbon</b>: every living thing needs it.

Poi arriva l’<b>ossigeno</b>, quello che respiri.
Then comes <b>oxygen</b>, the one you breathe.

Alla fine il <b>ferro</b>. Qui la fabbrica si ferma: unire il ferro non dà più energia.
Last comes <b>iron</b>. Here the factory stops: joining iron gives no more energy.

'E adesso?'
'What now?'

Senza più energia, la stella grande crolla su se stessa. <b>Tieni premuto</b>…
With no more energy, the big star collapses in on itself. <b>Press and hold</b>…

'Crolla'
'Collapse'

Bum, una <b>supernova</b>! Gli elementi volano nello spazio. Quelli più pesanti, come l’<b>oro</b>, nascono in eventi violentissimi: per esempio quando si scontrano due stelle di neutroni.
Boom, a <b>supernova</b>! The elements fly out into space. The heaviest ones, like <b>gold</b>, are born in very violent events: for example when two neutron stars crash into each other.

La polvere delle vecchie stelle si mescola ad altro gas. <b>Tieni premuto</b> per raccoglierla di nuovo.
The dust of the old stars mixes with other gas. <b>Press and hold</b> to gather it up again.

'Raccogli la polvere'
'Gather the dust'

Ecco il <b>Sole</b> e la <b>Terra</b>, circa 4,6 miliardi di anni fa. Dentro ci sono pezzi di stelle morte molto prima.
Here are the <b>Sun</b> and the <b>Earth</b>, about 4.6 billion years ago. Inside are pieces of stars that died long before.

E poi tocca a te. Ultima domanda: nel tuo corpo c’è tanta acqua, e nell’acqua c’è l’<b>idrogeno</b>. <b>Quando è nato quell’idrogeno?</b>
And then it’s your turn. Last question: there is a lot of water in your body, and in water there is <b>hydrogen</b>. <b>When was that hydrogen born?</b>

'Il giorno che sono nato'
'On my birthday'

'Con i dinosauri'
'With the dinosaurs'

'Dopo il Big Bang'
'After the Big Bang'

Molto, molto prima! <b>Ti ricordi chi è nato per primo?</b>
Much, much earlier! <b>Do you remember who was born first?</b>

Sì! Il tuo idrogeno ha quasi <b>13,8 miliardi di anni</b>. Il carbonio, l’ossigeno e il ferro vengono dalle stelle. Sei fatto di <b>Big Bang e polvere di stelle</b>.
Yes! Your hydrogen is almost <b>13.8 billion years</b> old. The carbon, oxygen and iron come from the stars. You are made of <b>Big Bang and stardust</b>.

'Chi abita nello zoo'
'Who lives in the zoo'

'Che cosa combinano'
'What they get up to'

'La macchina'
'The machine'

'Il rivelatore'
'The detector'

'Come si fa una scoperta'
'How to make a discovery'

'3 pezzi'
'3 pieces'

'1 solo'
'just 1'

'0,5 MeV'
'0.5 MeV'

'Pari!'
'Balanced!'

'Scoperta!'
'Discovery!'

L’elettrone lo conoscerai nella prossima missione.
You’ll meet the electron in the next mission.

'Conosci up e down'
'Meet up and down'

È il neutrino elettronico, che conosci già. Nasce in coppia con l’elettrone.
It’s the electron neutrino, which you already know. It is born together with the electron.

'Il film dell’universo','Dal Big Bang a te'
'The story of the universe','From the Big Bang to you'

`Particella 18: 
`Particle 18: 

Le parole dei fisici
The words physicists use

Come funziona il CERN
How CERN works

È il laboratorio dove i fisici fanno scontrare le particelle per scoprire di che cosa è fatto il mondo.
It’s the laboratory where physicists smash particles together to find out what the world is made of.

Scendi nel tunnel
Go down into the tunnel

'Acceleratore','Una macchina che fa correre le particelle fortissimo dentro un tubo, per poi farle scontrare.'
'Accelerator','A machine that makes particles race very fast inside a pipe, and then makes them collide.'

'Fascio','Tantissime particelle che viaggiano insieme nella stessa direzione, divise in gruppi.'
'Beam','Loads of particles travelling together in the same direction, split into bunches.'

'Collisione','Due particelle si scontrano e la loro energia diventa particelle nuove.'
'Collision','Two particles crash and their energy turns into new particles.'

'Rivelatore','La macchina fotografica gigante che circonda lo scontro. Ogni suo strato vede particelle diverse.'
'Detector','The giant camera around the collision. Each of its layers sees different particles.'

'Superconduttore','Un materiale che, quando è freddissimo, lascia passare l’elettricità senza nessun ostacolo.'
'Superconductor','A material that, when it is extremely cold, lets electricity through with nothing in its way.'

'Vuoto','Un posto senza aria e quasi senza niente. Nel tubo serve perché i protoni non sbattano contro l’aria.'
'Vacuum','A place with no air and almost nothing at all. The pipe needs it so that protons don’t bump into air.'

'Dentro il CERN'
'Inside CERN'

<b>ATLAS</b> è il più grande: 46 metri per 25, come un palazzo di otto piani messo sottoterra. Cerca creature nuove. Nel 2012 ha trovato l’<b>Higgs</b>, insieme a CMS.
<b>ATLAS</b> is the biggest: 46 metres by 25, like an eight-storey building put underground. It looks for new creatures. In 2012 it found the <b>Higgs</b>, together with CMS.

<b>CMS</b> è più piccolo di ATLAS, ma pesa il doppio: <b>14.000 tonnellate</b>. Anche lui ha trovato l’<b>Higgs</b>. Sono in due apposta: così uno controlla l’altro.
<b>CMS</b> is smaller than ATLAS, but weighs twice as much: <b>14,000 tonnes</b>. It found the <b>Higgs</b> too. There are two on purpose: each one checks the other.

<b>ALICE</b> guarda scontri tra nuclei di piombo. Per un istante i quark e i gluoni tornano una <b>zuppa caldissima</b>, come appena dopo il Big Bang.
<b>ALICE</b> watches collisions between lead nuclei. For an instant quarks and gluons become a <b>super hot soup</b> again, like just after the Big Bang.

<b>LHCb</b> studia il quark <b>bottom</b>. Vuole capire perché nel mondo c’è tanta materia e quasi niente [[ant|antimateria]].
<b>LHCb</b> studies the <b>bottom</b> quark. It wants to understand why the world has so much matter and almost no [[ant|antimatter]].

'Tracciatore']
'Tracker']

'Calorimetro giallo'
'Yellow calorimeter'

'Calorimetro arancione'
'Orange calorimeter'

'Camere per muoni']]
'Muon chambers']]

' metri'
' metres'

'Il tubo dei protoni'
'The proton pipe'

'Francia'
'France'

'Svizzera'
'Switzerland'

'Ginevra'
'Geneva'

'99,999999%'
'99.999999%'

'della velocità della luce'
'of the speed of light'

' giri al secondo'
' laps per second'

'La tua stanza'
'Your room'

'Il freezer'
'The freezer'

'Antartide'
'Antarctica'

'Lo spazio'
'Outer space'

'I magneti'
'The magnets'

'−271,3'
'−271.3'

'Vuoto!'
'Vacuum!'

'Tu'
'You'

`${l} metri × ${h}`
`${l} metres × ${h}`

Il <b>CERN</b> è un grande laboratorio vicino a Ginevra, tra Svizzera e Francia. Sopra ci sono prati e case. Il bello è sotto! <b>Tieni premuto</b> per scendere.
<b>CERN</b> is a big laboratory near Geneva, between Switzerland and France. Above there are fields and houses. The best part is below! <b>Press and hold</b> to go down.

'Scendi'
'Go down'

Siamo <b>100 metri sottoterra</b>. Qui c’è un [[acc|acceleratore]]: un tubo dove corrono i protoni. La roccia sopra la testa ferma buona parte delle particelle che piovono dal cielo.
We are <b>100 metres underground</b>. Here is an [[acc|accelerator]]: a pipe where protons race. The rock above our heads stops many of the particles that rain down from the sky.

Il tubo si chiude ad anello. Si chiama <b>LHC</b> ed è l’acceleratore più grande del mondo. <b>Tieni premuto</b> per fare un giro intero.
The pipe closes into a ring. It’s called the <b>LHC</b> and it’s the biggest accelerator in the world. <b>Press and hold</b> to do a full lap.

'Fai il giro'
'Do a lap'

<b>27 chilometri</b>! A piedi ci vogliono più di cinque ore. L’anello passa sotto due nazioni. I quattro punti colorati sono gli <b>esperimenti</b>: lì i protoni si scontrano.
<b>27 kilometres</b>! On foot it takes more than five hours. The ring runs under two countries. The four coloured dots are the <b>experiments</b>: that’s where the protons collide.

I protoni vengono da un gas, l’<b>idrogeno</b>. Non partono subito nell’anello grande: prima prendono la rincorsa in quelli piccoli. <b>Premi per mandarli avanti.</b>
The protons come from a gas, <b>hydrogen</b>. They don’t start in the big ring: first they take a run-up in the small ones. <b>Press to send them on.</b>

'Al prossimo!'
'Next one!'

Dal <b>Linac4</b>, che è dritto, al <b>Booster</b>.
From <b>Linac4</b>, which is straight, to the <b>Booster</b>.

Ora il <b>PS</b>: è nato nel 1959 e lo usano ancora.
Now the <b>PS</b>: it was born in 1959 and they still use it.

Poi l’<b>SPS</b>, lungo 7 chilometri. Qui nel 1983 hanno scoperto W e Z.
Then the <b>SPS</b>, 7 kilometres long. This is where W and Z were discovered in 1983.

Eccoci nell’<b>LHC</b>! È come cambiare le marce in bicicletta: ogni anello dà più velocità.
Here we are in the <b>LHC</b>! It’s like changing gears on a bike: each ring adds more speed.

Niente corre più veloce della <b>luce</b>. Il protone può solo provare a raggiungerla. <b>Tieni premuto</b> per accelerare!
Nothing goes faster than <b>light</b>. The proton can only try to catch up. <b>Press and hold</b> to speed up!

'Accelera'
'Speed up'

Quasi! In un secondo resta indietro di <b>circa 3 metri</b> appena. A questa velocità fa il giro dell’anello <b>11.245 volte al secondo</b>. La luce però non la raggiunge mai.
So close! In one second it falls only <b>about 3 metres</b> behind. At this speed it goes around the ring <b>11,245 times a second</b>. But it never catches the light.

Per far curvare protoni così veloci servono magneti fortissimi, e funzionano solo al <b>grande freddo</b>. <b>Tieni premuto</b> per raffreddare.
To bend protons this fast you need super strong magnets, and they only work in the <b>deep cold</b>. <b>Press and hold</b> to cool them.

<b>271 gradi sotto zero</b>: più freddo dello spazio tra le stelle! Così l’elettricità corre nei magneti senza nessun ostacolo. Si chiamano [[sup|superconduttori]].
<b>271 degrees below zero</b>: colder than the space between the stars! This way electricity runs through the magnets with nothing in its way. They are called [[sup|superconductors]].

Ops! Senza magneti il protone va dritto e sbatte contro il tubo. <b>Accendi i magneti</b> e guarda.
Oops! Without magnets the proton goes straight and hits the pipe. <b>Switch on the magnets</b> and watch.

Ecco, ora curva! Lungo l’anello ci sono <b>1.232 magneti</b> così, i [[dip|dipoli]]. Ognuno è lungo 15 metri, più di un autobus. Nel gioco li accendi tu, nelle missioni 9 e 12.
There, now it turns! Along the ring there are <b>1,232 magnets</b> like these, the [[dip|dipoles]]. Each one is 15 metres long, longer than a bus. In the game you switch them on, in missions 9 and 12.

Nel tubo non ci deve essere <b>aria</b>, se no i protoni ci sbattono contro. <b>Tocca le palline azzurre</b> per toglierla tutta.
There must be no <b>air</b> in the pipe, or the protons bump into it. <b>Tap the blue balls</b> to take it all out.

tastiera('Aria '
tastiera('Air '

Pulito! Dentro il tubo c’è il [[vuo|vuoto]]: quasi niente, come sulla Luna. Ora i protoni corrono liberi.
All clean! Inside the pipe there is a [[vuo|vacuum]]: almost nothing, like on the Moon. Now the protons run free.

I protoni viaggiano in gruppi, i [[fas|fasci]]. Uno gira in un senso, uno nell’altro. In ogni gruppo ce ne sono circa <b>100 miliardi</b>! <b>Tieni premuto</b> per farli incontrare.
Protons travel in two [[fas|beams]], split into bunches. One beam goes one way, one goes the other. Each bunch holds about <b>100 billion</b> of them! <b>Press and hold</b> to make them meet.

Le creature nuove spariscono subito. Per vederle serve un [[riv|rivelatore]]: una <b>macchina fotografica gigante</b> a strati, come una cipolla. Guardalo tagliato a fetta. <b>Aggiungi gli strati!</b>
The new creatures vanish right away. To see them you need a [[riv|detector]]: a <b>giant camera</b> in layers, like an onion. Look at it cut into a slice. <b>Add the layers!</b>

'Aggiungi uno strato'
'Add a layer'

Il <b>tracciatore</b> segna la strada, come le impronte sulla neve.
The <b>tracker</b> marks the path, like footprints in the snow.

Lo strato <b>giallo</b> ferma elettroni e fotoni e misura la loro energia.
The <b>yellow</b> layer stops electrons and photons and measures their energy.

Lo strato <b>arancione</b> ferma i protoni e le altre creature fatte di quark.
The <b>orange</b> layer stops protons and the other creatures made of quarks.

Lo strato <b>viola</b> vede chi riesce ad attraversare tutto: i <b>muoni</b>.
The <b>purple</b> layer sees those who get through everything: the <b>muons</b>.

Quel puntino in basso sei <b>tu</b>: il rivelatore più grande è alto 25 metri! Quando nelle missioni vedi questo cerchio colorato, ora sai che cos’è.
That tiny dot at the bottom is <b>you</b>: the biggest detector is 25 metres tall! When you see this coloured circle in the missions, now you know what it is.

Attorno all’anello ci sono <b>quattro grandi esperimenti</b>. Ognuno ha il suo rivelatore. <b>Vai a trovarli tutti!</b>
Around the ring there are <b>four big experiments</b>. Each one has its own detector. <b>Visit them all!</b>

Adesso sai leggere il gioco: l’<b>anello</b> è il tunnel, le <b>scie</b> sono i fasci, il <b>cerchio a strati</b> è il rivelatore. L’ultima cosa: <b>l’LHC ora è spento</b>. Lo stanno potenziando, e dovrebbe ripartire verso la metà del 2030.
Now you can read the game: the <b>ring</b> is the tunnel, the <b>trails</b> are the beams, the <b>layered circle</b> is the detector. One last thing: <b>the LHC is switched off right now</b>. They are making it more powerful, and it should restart around the middle of 2030.

'Visita al CERN','Cento metri sottoterra'
'A visit to CERN','One hundred metres underground'

'Ostacoli':'Via libera!'
'Obstacles':'All clear!'

'Nel gioco: missioni '
'In the game: missions '

'Cento metri sottoterra','Vicino a Ginevra, sotto prati e case, tra Svizzera e Francia.'
'One hundred metres down','Near Geneva, under fields and houses, between Switzerland and France.'

'La rincorsa','I protoni vengono dall’idrogeno e passano da anelli sempre più grandi.'
'The run-up','Protons come from hydrogen and pass through bigger and bigger rings.'

'Quasi come la luce','I protoni arrivano al 99,999999% della velocità della luce.'
'Almost like light','Protons reach 99.999999% of the speed of light.'

'Più freddo dello spazio','I magneti lavorano a 271 gradi sotto zero, e così diventano fortissimi.','9 e 12'
'Colder than space','The magnets work at 271 degrees below zero, and that makes them super strong.','9 and 12'

'Un tubo senz’aria','Dentro c’è il vuoto: i protoni non devono sbattere contro niente.'
'A pipe with no air','There is a vacuum inside: the protons must not bump into anything.'

'I rivelatori','Macchine fotografiche alte come palazzi, fatte a strati come una cipolla.','4, 7, 8 e 9'
'The detectors','Cameras as tall as buildings, made in layers like an onion.','4, 7, 8 and 9'

'Quattro esperimenti','ATLAS, CMS, ALICE e LHCb: ognuno cerca risposte diverse.'
'Four experiments','ATLAS, CMS, ALICE and LHCb: each one looks for different answers.'

Non sai che cos’è un acceleratore? <a href="#cern">Visita prima il CERN</a>.
Don’t know what an accelerator is? <a href="#cern">Visit CERN first</a>.

Facciamoli correre in un [[acc|acceleratore]]! Quando passano nella [[rad|cavità]] in alto prendono una spinta, come su un’altalena. <b>Premi «Spingi» quando vedi «Ora!»</b>
Let’s make them race in an [[acc|accelerator]]! When they pass through the [[rad|cavity]] at the top they get a push, like on a swing. <b>Press “Push” when you see “Now!”</b>

Le particelle sono troppo piccole per vederle. Ma lasciano impronte, come un gatto sulla neve! Il [[riv|rivelatore]] ha quattro strati colorati: <b>guarda dove si ferma ognuna</b>.
Particles are too small to see. But they leave footprints, like a cat in the snow! The [[riv|detector]] has four coloured layers: <b>watch where each one stops</b>.

'Scontra','Bum! Quasi tutti si mancano, ma qualcuno si scontra. L’energia diventa <b>creature nuove</b>, che schizzano via. Quando tutto va a pieno ritmo succede più di <b>un miliardo di volte al secondo</b>.
'Collide','Boom! Almost all of them miss, but a few collide. The energy turns into <b>new creatures</b> that shoot away. At full speed this happens more than <b>a billion times a second</b>.

'Un anello di 27 chilometri','Si chiama LHC ed è il più grande del mondo. Nel gioco trovi anche anelli più piccoli.','3, 9 e 12'
'A 27-kilometre ring','It’s called the LHC and it’s the biggest in the world. In the game you’ll also find smaller rings.','3, 9 and 12'

'Clic!'
'Click!'

Le pagine dello zoo
The pages of the zoo

Sotto lo zoo ci sono quattro giganti
Under the zoo live four giants

Non sono particelle: sono le <b>forze</b>. Non le vedi mai, ma reggono tutto.
They are not particles: they are the <b>forces</b>. You never see them, but they hold everything up.

Scendi dai giganti
Go down to the giants

Il sentiero delle missioni
The mission trail

<h1 tabindex="-1">Le quattro forze</h1><p>Le particelle sono gli abitanti dello zoo. Le forze sono le regole: decidono chi si attira, chi si respinge e chi si trasforma. Ogni gigante manda in giro un messaggero, il suo bosone.</p>
<h1 tabindex="-1">The four forces</h1><p>Particles are the ones who live in the zoo. Forces are the rules: they decide who attracts, who repels and who transforms. Each giant sends out a messenger, its boson.</p>

Un mondo in piccolo, con il Sole, un bambino e un atomo
A tiny world, with the Sun, a child and an atom

E se un gigante dorme?
What if a giant falls asleep?

Spegni una forza e guarda che cosa succede al mondo.
Switch off a force and see what happens to the world.

aria-label="Spegni una forza"
aria-label="Switch off a force"

<h1 tabindex="-1">Come funziona il CERN</h1><p>È il laboratorio dove i fisici fanno scontrare le particelle per scoprire di che cosa è fatto il mondo.</p>
<h1 tabindex="-1">How CERN works</h1><p>It’s the laboratory where physicists smash particles together to find out what the world is made of.</p>

<h1 tabindex="-1">Come è nato il mondo</h1>
<h1 tabindex="-1">How the world was born</h1>

<h1 tabindex="-1">Come si costruisce il mondo</h1><p>Ogni creatura ha un lavoro. Insieme fanno tutto quello che vedi, e anche te.</p>
<h1 tabindex="-1">How the world is built</h1><p>Every creature has a job. Together they make everything you see, and you too.</p>

<h1 tabindex="-1">Il Modello Standard</h1><p>È la tabella dei fisici. A sinistra la materia, in tre generazioni: la seconda e la terza sono copie più pesanti della prima. A destra i bosoni.</p>
<h1 tabindex="-1">The Standard Model</h1><p>This is the physicists’ table. On the left, matter, in three generations: the second and the third are heavier copies of the first. On the right, the bosons.</p>

fo:'Forza forte'
fo:'Strong force'

fo:'Forza elettromagnetica'
fo:'Electromagnetic force'

fo:'Forza debole'
fo:'Weak force'

['Forza forte','La forza che tiene insieme i quark. La portano i gluoni. I fisici la chiamano anche interazione forte.']
['Strong force','The force that holds quarks together. Gluons carry it. Physicists also call it the strong interaction.']

mn:'Il fotone',fa:'Attira le cariche opposte e respinge quelle uguali. Tiene gli elettroni attorno al nucleo e fa la luce.'
mn:'The photon',fa:'It pulls opposite charges together and pushes equal ones apart. It keeps electrons around the nucleus and makes light.'

Sono la corrente, le calamite e la luce: è sempre la stessa forza. Se non cadi attraverso la sedia è merito mio.
I am electricity, magnets and light: it’s always the same force. If you don’t fall through your chair, that’s thanks to me.

chi:'Chi ha carica elettrica'
chi:'Anyone with electric charge'

Lontanissimo, ma più si va lontano e più è debole
Very, very far, but the farther you go the weaker it gets

Copenaghen, 1820. Hans Christian Ørsted accese una corrente vicino a una bussola, e l’ago si mosse.
Copenhagen, 1820. Hans Christian Ørsted switched on a current near a compass, and the needle moved.

n:'Forza forte',br:'Forte'
n:'Strong force',br:'Strong'

mn:'Il gluone',fa:'Incolla i quark dentro i protoni, e tiene stretti protoni e neutroni nel nucleo.'
mn:'The gluon',fa:'It glues quarks inside protons, and holds protons and neutrons tight in the nucleus.'

Sono la più forte di tutte, ma ho le braccia cortissime: appena fuori dal nucleo non mi sente più nessuno.
I am the strongest of all, but my arms are very short: just outside the nucleus nobody feels me any more.

chi:'Quark e gluoni',lon:'Solo dentro il nucleo'
chi:'Quarks and gluons',lon:'Only inside the nucleus'

Osaka, 1935. Hideki Yukawa spiegò che cosa tiene unito il nucleo. Ai quark e ai gluoni si arrivò molto dopo.
Osaka, 1935. Hideki Yukawa explained what holds the nucleus together. Quarks and gluons came much later.

n:'Forza debole',br:'Debole'
n:'Weak force',br:'Weak'

mn:'I bosoni W e Z',fa:'Trasforma una particella in un’altra. Così un neutrone diventa protone, e il Sole può brillare.'
mn:'The W and Z bosons',fa:'It turns one particle into another. That’s how a neutron becomes a proton, and how the Sun can shine.'

Non attiro e non spingo quasi niente. Io trasformo! Agisco di rado, e per questo il Sole dura tanto.
I hardly pull or push anything. I transform! I act rarely, and that’s why the Sun lasts so long.

Tutti i quark e tutti i leptoni, anche i neutrini
All quarks and all leptons, even neutrinos

Ancora meno della forza forte
Even less far than the strong force

Roma, 1934. Enrico Fermi pubblicò la prima teoria di questa forza, partendo dai neutroni che si trasformano.
Rome, 1934. Enrico Fermi published the first theory of this force, starting from neutrons that transform.

n:'Gravità',br:'Gravità'
n:'Gravity',br:'Gravity'

Nessuno lo ha mai trovato
Nobody has ever found it

Attira tutto verso tutto. Tiene te per terra, la Luna attorno alla Terra e la Terra attorno al Sole.
It pulls everything towards everything. It keeps you on the ground, the Moon around the Earth and the Earth around the Sun.

Sono la più debole dei quattro, ma arrivo dappertutto e non smetto mai di tirare. Per questo comando le stelle e i pianeti.
I am the weakest of the four, but I reach everywhere and never stop pulling. That’s why I rule stars and planets.

Tutti, anche la luce
Everyone, even light

1687. Isaac Newton capì che la mela e la Luna cadono per la stessa ragione.
1687. Isaac Newton showed that the apple and the Moon fall for the same reason.

Sotto lo zoo vive un gigante che sta dappertutto: nelle prese, nelle calamite, nella luce. Scopriamo la sua <b>prima regola</b>.
Under the zoo lives a giant who is everywhere: in sockets, in magnets, in light. Let’s discover its <b>first rule</b>.

Cariche <b>opposte si attirano</b>. Per questo l’elettrone, che è −, resta vicino al nucleo, che è +.
<b>Opposite charges attract</b>. That’s why the electron, which is −, stays near the nucleus, which is +.

Cariche <b>uguali si respingono</b>. Due elettroni non vogliono mai stare vicini.
<b>Equal charges repel</b>. Two electrons never want to be close.

Anche le calamite hanno due lati, Nord e Sud. <b>Lati opposti si attirano</b>.
Magnets have two sides too, North and South. <b>Opposite sides attract</b>.

<b>Lati uguali si respingono</b>: prova con due calamite vere, sembra che ci sia una molla.
<b>Equal sides repel</b>: try it with two real magnets, it feels like there’s a spring.

Ecco due cariche elettriche. <b>Che cosa fanno?</b>
Here are two electric charges. <b>What do they do?</b>

Ecco due calamite. <b>Che cosa fanno?</b>
Here are two magnets. <b>What do they do?</b>

'Si attirano'
'They attract'

'Si respingono'
'They repel'

Guarda bene: è il contrario. 
Look closely: it’s the opposite. 

Elettricità e calamite sembrano due cose diverse. Ma nel 1820 Ørsted mette una bussola vicino a un filo… <b>Tieni premuto</b> per accendere la corrente.
Electricity and magnets look like two different things. But in 1820 Ørsted puts a compass near a wire… <b>Press and hold</b> to switch on the current.

'Accendi la corrente'
'Switch on the current'

L’ago si è girato! La corrente nel filo si comporta come una calamita. <b>Elettricità e magnetismo sono la stessa forza</b>: la forza elettromagnetica.
The needle turned! The current in the wire behaves like a magnet. <b>Electricity and magnetism are the same force</b>: the electromagnetic force.

Ultima prova. Una graffetta è attirata in su da una <b>calamita piccola</b>, e in giù dalla gravità di <b>tutta la Terra</b>. Chi vince?
Last test. A paper clip is pulled up by a <b>small magnet</b>, and down by the gravity of <b>the whole Earth</b>. Who wins?

'La calamita','c'
'The magnet','c'

'La Terra','t'
'The Earth','t'

(r==='c'?'Sì! ':'Sembra strano, ma vince la calamita! ')+'La forza elettromagnetica è <b>enormemente più forte</b> della gravità.'
(r==='c'?'Yes! ':'It seems strange, but the magnet wins! ')+'The electromagnetic force is <b>enormously stronger</b> than gravity.'

'Conosci il gigante'
'Meet the giant'

'Nucleo di elio',m,S*.88
'Helium nucleus',m,S*.88

Ti ricordi? Le cariche uguali si respingono. Nel nucleo però ci sono tanti <b>protoni</b>, tutti con il +, e stanno <b>vicinissimi</b>. Come fanno?
Remember? Equal charges repel. But in the nucleus there are lots of <b>protons</b>, all with a +, and they sit <b>very close together</b>. How do they do it?

'Proviamo'
'Let’s try'

<b>Tieni premuto</b> per avvicinare due protoni. Più sono vicini, più si spingono via: non mollare!
<b>Press and hold</b> to bring two protons closer. The closer they are, the harder they push away: don’t let go!

'Tieni e spingi'
'Hold and push'

Due protoni da soli però tremano e si staccano subito. Serve altra colla. <b>Chi aggiungi</b> per tenerli fermi?
But two protons on their own shake and come apart at once. They need more glue. <b>Who do you add</b> to keep them still?

+'Protone','p','chi'
+'Proton','p','chi'

+'Neutrone','n','chi'
+'Neutron','n','chi'

Meglio! Il <b>neutrone</b> non ha carica: porta colla e non spinge via nessuno. <b>Aggiungine ancora uno.</b>
Better! The <b>neutron</b> has no charge: it brings glue and pushes nobody away. <b>Add one more.</b>

Fermissimo! Due protoni e due neutroni: è il nucleo dell’<b>elio</b>, quello dei palloncini.
Rock solid! Two protons and two neutrons: it’s the nucleus of <b>helium</b>, the gas in balloons.

Un altro protone spinge ancora di più, e rimbalza via. Ci vuole qualcuno <b>senza carica</b>.
Another proton pushes even harder, and bounces off. You need someone <b>with no charge</b>.

'Fino alla Luna'
'As far as the Moon'

'Per tutta la stanza'
'Across the room'

'Solo dentro il nucleo','n'
'Only inside the nucleus','n'

Se è così forte, perché non la senti mai? <b>Fin dove arriva</b>, secondo te?
If it’s so strong, why do you never feel it? <b>How far does it reach</b>, do you think?

Se arrivasse così lontano, si incollerebbe tutto! <b>Pensa più piccolo.</b>
If it reached that far, everything would stick together! <b>Think smaller.</b>

Giusto! È fortissima, ma ha le <b>braccia cortissime</b>. Due protoni la sentono solo quando quasi si toccano.
Right! It’s super strong, but it has <b>very short arms</b>. Two protons feel it only when they almost touch.

'Antineutrino',S*.8
'Antineutrino',S*.8

scritta(c,'Elettrone',S*.84
scritta(c,'Electron',S*.84

'Protone':'Neutrone',m*.8
'Proton':'Neutron',m*.8

'Questo è un <b>up</b>, ed è tranquillo. Tocca uno dei due <b>down</b>, quelli che tremano.'
'This is an <b>up</b>, and it’s calm. Tap one of the two <b>downs</b>, the shaking ones.'

Questo è un <b>neutrone</b>: un up e due down. Da solo, fuori da un nucleo, dura in media <b>un quarto d’ora</b>. Poi arriva il gigante trasformista.
This is a <b>neutron</b>: one up and two downs. Alone, outside a nucleus, it lasts on average <b>a quarter of an hour</b>. Then the shape-shifting giant arrives.

'Fammi vedere'
'Show me'

Uno dei due <b>down</b> sta per cambiare. <b>Toccalo!</b>
One of the two <b>downs</b> is about to change. <b>Tap it!</b>

Il down è diventato un <b>up</b>! Per un attimo è uscito un [[bos|bosone]] <b>W</b>, che si è trasformato in un elettrone e un antineutrino.
The down has become an <b>up</b>! For an instant out came a <b>W</b> [[bos|boson]], which turned into an electron and an antineutrino.

Adesso conta: <b>due up e un down</b>. Che cosa è diventato il neutrone?
Now count: <b>two ups and one down</b>. What has the neutron become?

[['p','Protone'],['nn','Neutrone'],['e','Elettrone']]
[['p','Proton'],['nn','Neutron'],['e','Electron']]

Il neutrone ha <b>un</b> up e due down. Qui gli up sono due: <b>chi è?</b>
The neutron has <b>one</b> up and two downs. Here there are two ups: <b>who is it?</b>

L’elettrone non è fatto di quark. <b>Chi ha due up e un down?</b>
The electron is not made of quarks. <b>Who has two ups and one down?</b>

'Entra nel Sole'
'Enter the Sun'

Nel cuore del Sole i protoni si scontrano di continuo, e quasi sempre <b>rimbalzano</b>. <b>Tieni premuto</b> e aspetta il trasformista.
In the heart of the Sun protons keep bumping into each other, and almost always <b>bounce off</b>. <b>Press and hold</b>, and wait for the shape-shifter.

'Tieni e fai scontrare'
'Hold and bump them'

Eccolo! Un protone è diventato un <b>neutrone</b>, e i due sono rimasti attaccati. Sono usciti anche un positrone e un neutrino.
There it is! One proton became a <b>neutron</b>, and the two stayed together. A positron and a neutrino came out too.

'E poi?'
'And then?'

Così comincia la catena che fa <b>brillare il Sole</b>. Succede di rado: in media un protone aspetta <b>miliardi di anni</b>. Per questo il Sole non si consuma in fretta.
This starts the chain that makes <b>the Sun shine</b>. It happens rarely: on average a proton waits <b>billions of years</b>. That’s why the Sun doesn’t burn out quickly.

<b>Troppo piano:</b> la palla ricade sulla Terra. Aspetta che la freccia arrivi nel <b>verde</b>.
<b>Too slow:</b> the ball falls back to Earth. Wait until the arrow is in the <b>green</b>.

<b>Troppo forte:</b> la palla scappa lontanissimo. Aspetta che la freccia sia nel <b>verde</b>.
<b>Too fast:</b> the ball flies far, far away. Wait until the arrow is in the <b>green</b>.

scritta(c,'Martello'
scritta(c,'Hammer'

scritta(c,'Piuma'
scritta(c,'Feather'

L’ultimo gigante lo conosci bene: ti tiene per terra. Nel 1971 l’astronauta David Scott, sulla Luna, lasciò cadere insieme <b>un martello e una piuma</b>. Lassù non c’è aria. <b>Chi arriva prima?</b>
You know the last giant well: it keeps you on the ground. In 1971, on the Moon, the astronaut David Scott dropped <b>a hammer and a feather</b> together. There’s no air up there. <b>Which lands first?</b>

'Il martello','m'
'The hammer','m'

'La piuma','p'
'The feather','p'

'Insieme','i'
'Together','i'

(r==='i'?'Proprio così, <b>insieme</b>! ':'Sorpresa: arrivano <b>insieme</b>! ')+'La gravità fa cadere tutto allo stesso modo. Sulla Terra la piuma è lenta solo perché la frena l’aria.'
(r==='i'?'That’s it, <b>together</b>! ':'Surprise: they land <b>together</b>! ')+'Gravity makes everything fall in the same way. On Earth the feather is slow only because air holds it back.'

'E la Luna perché non cade?'
'Why doesn’t the Moon fall?'

Se lo chiese anche Newton, e immaginò un cannone su una montagna altissima. <b>Premi «Spara» quando la freccia è nel verde.</b>
Newton wondered too, and imagined a cannon on a very high mountain. <b>Press “Fire” when the arrow is in the green.</b>

pulsante('Spara'
pulsante('Fire'

<b>In orbita!</b> La palla continua a cadere, ma la Terra è rotonda e le curva via da sotto: la manca sempre.
<b>In orbit!</b> The ball keeps falling, but the Earth is round and curves away beneath it: it always misses.

La <b>Luna</b> fa così: cade sempre attorno alla Terra. La mela, la Luna e tu: <b>è la stessa forza</b>. Ogni gigante ha un messaggero. <b>Chi porta la gravità?</b>
That’s what the <b>Moon</b> does: it’s always falling around the Earth. The apple, the Moon and you: <b>it’s the same force</b>. Every giant has a messenger. <b>Who carries gravity?</b>

'Il fotone','y'
'The photon','y'

'Il gluone','g'
'The gluon','g'

'Nessuno lo sa'
'Nobody knows'

Il fotone lavora già per la forza elettromagnetica. <b>E allora?</b>
The photon already works for the electromagnetic force. <b>So who is it?</b>

Il gluone lavora già per la forza forte. <b>E allora?</b>
The gluon already works for the strong force. <b>So who is it?</b>

Esatto: <b>non lo sa ancora nessuno</b>! Gli hanno già dato un nome, gravitone, ma non l’ha mai visto nessuno. La gravità non sta nemmeno nel Modello Standard.
Exactly: <b>nobody knows yet</b>! It already has a name, the graviton, but nobody has ever seen it. Gravity isn’t even in the Standard Model.

['Tutte accese','Con le quattro forze al lavoro il Sole brilla, tu stai per terra e gli atomi restano interi.']
['All switched on','With the four forces at work the Sun shines, you stay on the ground and atoms stay whole.']

['Senza gravità','Niente ti tiene per terra: voli via, e con te l’aria e il mare. Il Sole si allarga e si disperde.']
['Without gravity','Nothing keeps you on the ground: you fly away, and so do the air and the sea. The Sun swells and scatters.']

['Senza forza elettromagnetica','Gli elettroni scappano e gli atomi si sfasciano. Niente luce, niente sassi, niente te.']
['Without the electromagnetic force','Electrons run away and atoms fall apart. No light, no stones, no you.']

['Senza forza forte','I nuclei esplodono, e protoni e neutroni si sciolgono in quark. Resta solo l’idrogeno? Nemmeno quello.']
['Without the strong force','Nuclei burst, and protons and neutrons melt into quarks. Not even hydrogen is left.']

['Senza forza debole','Il Sole non riesce più a trasformare protoni in neutroni, e piano piano si spegne.']
['Without the weak force','The Sun can no longer turn protons into neutrons, and little by little it goes out.']

k==='0'?'Tutte accese'
k==='0'?'All on'

<span>Messaggero: $
<span>Messenger: $

'La calamita','Copenaghen, 1820'
'The magnet','Copenhagen, 1820'

'Protoni testardi'
'Stubborn protons'

'Il trasformista','Roma, 1934'
'The shape-shifter','Rome, 1934'

'Il cannone di Newton'
'Newton’s cannon'

'Gigante '+id.slice(1):'Missione '+id.slice(1)
'Giant '+id.slice(1):'Mission '+id.slice(1)

'Occhio curioso'
'Curious eye'

'Naso da scienza'
'Nose for science'

'Mente atomica'
'Atomic mind'

'Cervello quantico'
'Quantum brain'

'Genio delle particelle'
'Particle genius'

'Leggenda dello zoo'
'Legend of the zoo'

n+(n===1?' stella su 3':' stelle su 3'):'da fare'
n+' of 3 stars':'to do'

<span>Il tuo grado</span>
<span>Your rank</span>

'tre stelle, perfetto!'
'three stars, perfect!'

'due stelle! Con meno errori arrivi a tre.'
'two stars! Fewer mistakes will get you three.'

'una stella! Rigioca con meno errori per averne di più.'
'one star! Play again with fewer mistakes to get more.'

'Ogni tappa è un gioco. Meno errori fai, più stelle prendi. Puoi rifarle quando vuoi.'
'Every stop is a game. The fewer mistakes you make, the more stars you get. Play them again whenever you like.'

'Hai finito il sentiero! Ora puoi rigiocare per prendere tutte le stelle.'
'You finished the trail! Now you can play again to get all the stars.'

'Inventa la numero 18'
'Invent number 18'

'Missioni','Segui il sentiero, tappa dopo tappa, e raccogli le stelle.'
'Missions','Follow the trail, stop by stop, and collect the stars.'

'Forze','I quattro giganti che tengono insieme il mondo.'
'Forces','The four giants that hold the world together.'

'Scendi nel tunnel dove si scontrano i protoni.'
'Go down the tunnel where protons collide.'

'Come è nato l’universo, dal primo istante a te.'
'How the universe was born, from the first instant to you.'

'Costruisci','Dai quark agli atomi, fino all’acqua e ai gatti.'
'Build','From quarks to atoms, all the way to water and cats.'

'Tabella','Il Modello Standard: tutte le particelle in ordine.'
'Table','The Standard Model: all the particles in order.'

'Parole','Il dizionario dei fisici, con le figure che si muovono.'
'Words','The physicists’ dictionary, with pictures that move.'

'Numero 18','Inventa la particella che nessuno ha ancora trovato.'
'Number 18','Invent the particle nobody has found yet.'

R('Che cosa fa',p.fa)+R('Messaggero',p.mn)+R('Chi la sente',p.chi)+R('Fin dove arriva',p.lon)+R('Scoperta',p.sto)
R('What it does',p.fa)+R('Messenger',p.mn)+R('Who feels it',p.chi)+R('How far it reaches',p.lon)+R('Discovery',p.sto)

${nuova?F?'Svegliato!':'Portala allo zoo':'Chiudi'}
${nuova?F?'It’s awake!':'Take it to the zoo':'Close'}

'La numero 18 tocca a te':pr==='m1'?'Prima missione'
'Number 18 is up to you':pr==='m1'?'First mission'

', gigante da svegliare'
', a giant to wake up'

n:'Forza elettro
n:'Electro

magnetica',br:'Elettromagnetica'
magnetic force',br:'Electromagnetic'

['Leptone','Elettrone, muone, tau e i tre neutrini. Non sentono la forza forte.']
['Lepton','Electron, muon, tau and the three neutrinos. They do not feel the strong force.']

FIRME={e:['Elettrone'
FIRME={e:['Electron'

<span class="ig"></span>Gioca</h2><p>Qui fai tu: provi, sbagli, costruisci e inventi.</p>
<span class="ig"></span>Play</h2><p>Here it’s up to you: try, get it wrong, build and invent.</p>

<span class="is"></span>Scopri</h2><p>Qui guardi e leggi con calma, per capire come funziona il mondo.</p>
<span class="is"></span>Discover</h2><p>Here you look and read at your own pace, to see how the world works.</p>

${IGI}Gioca</span>
${IGI}Play</span>

${ISC}Scopri</span>
${ISC}Discover</span>

con diciassette missioni diverse: si entra
with seventeen different missions: zoom

Diciassette missioni per trovare le 17 particelle elementari e i quattro giganti, le forze: ogni particella è una creatura, ogni missione è una scoperta vera.
Seventeen missions to find the 17 elementary particles and the four giants, the forces: every particle is a creature, every mission is a real discovery.

Le missioni sono ispirate a scoperte vere: il luogo e l’anno sono quelli giusti. Solo la sfida finale è inventata. Non sai che cos’è un acceleratore? <a href="#cern">Visita prima il CERN</a>.
The missions are inspired by real discoveries: the place and the year are the true ones. Only the final challenge is made up. Don’t know what an accelerator is? <a href="#cern">Visit CERN first</a>.

${tot} stelle su ${TUTTE}${su?`. A ${su[0]} diventi «${su[1]}»`:'. Le hai prese tutte!'}
${tot} of ${TUTTE} stars${su?`. At ${su[0]} you become “${su[1]}”`:'. You have them all!'}

<p class="nota">Vuoi metterti alla prova? I giganti ti aspettano nelle tappe del <a href="#missioni">sentiero</a>.</p>
<p class="nota">Want to test yourself? The giants are waiting for you along the <a href="#missioni">trail</a>.</p>

<dt>Chi la sente</dt>
<dt>Who feels it</dt>

<dt>Fin dove arriva</dt>
<dt>How far it reaches</dt>

<dt>Scoperta</dt>
<dt>Discovery</dt>

'La sfida dei giganti','Sotto il tuo zoo, adesso'
'The giants’ challenge','Under your zoo, right now'

'Gran finale'
'Grand finale'

<b>La forza elettromagnetica</b> pensa a cariche, calamite e luce.
<b>The electromagnetic force</b> looks after charges, magnets and light.

<b>La forza forte</b> tiene stretti i quark e i nuclei.
<b>The strong force</b> holds quarks and nuclei tight.

<b>La forza debole</b> trasforma una particella in un’altra.
<b>The weak force</b> turns one particle into another.

<b>La gravità</b> tira giù le cose e tiene in giro lune e pianeti.
<b>Gravity</b> pulls things down and keeps moons and planets going round.

Il prato non tiene più giù nessuno: <b>volano via tutti!</b>
Nobody stays on the grass any more: <b>they’re all floating away!</b>

La calamita <b>non si attacca più</b> al frigo!
The magnet <b>won’t stick</b> to the fridge any more!

Nel nucleo i protoni si spingono: <b>stanno scappando!</b>
In the nucleus the protons are pushing: <b>they’re getting away!</b>

Questo neutrone è solo: è ora che <b>diventi un protone!</b>
This neutron is all alone: it’s time it <b>became a proton!</b>

La <b>Luna scappa</b> dalla Terra!
The <b>Moon is running away</b> from the Earth!

Si è spenta la <b>luce!</b> Servono fotoni.
The <b>light went out!</b> We need photons.

I tre <b>quark scappano</b> dal protone!
The three <b>quarks are escaping</b> from the proton!

Un quark down vuole <b>diventare un up!</b>
A down quark wants to <b>become an up!</b>

La mela si è staccata dal ramo, ma <b>resta a mezz’aria!</b>
The apple came off the branch, but <b>it’s stuck in mid-air!</b>

L’<b>elettrone scappa</b> dal suo atomo!
The <b>electron is escaping</b> from its atom!

Il <b>nucleo dell’elio</b> si sta aprendo!
The <b>helium nucleus</b> is coming apart!

Nel Sole un protone deve <b>diventare un neutrone!</b>
In the Sun a proton has to <b>become a neutron!</b>

Ora servono <b>tutti e quattro i giganti</b>. Dal cielo cadono i guai: tu chiama <b>il gigante giusto</b>. A ogni risposta esatta lo zoo sale di un gradino. Portalo in cima!
Now you need <b>all four giants</b>. Trouble is falling from the sky: call <b>the right giant</b>. With every right answer the zoo goes up one step. Take it to the top!

'Comincia'
'Start'

' <b>Chi chiami?</b>'
' <b>Who do you call?</b>'

`Non è lavoro suo. ${MANO[r]}<br>${g[1]} <b>Chi chiami?</b>`
`That’s not this giant’s job. ${MANO[r]}<br>${g[1]} <b>Who do you call?</b>`

' di fila!'
' in a row!'

'<b>Preso!</b> '
'<b>Got it!</b> '

Lo zoo è <b>in cima</b>! Nel mondo vero i quattro giganti lavorano così, <b>tutti insieme e senza fermarsi mai</b>. Anche adesso, dentro di te.
The zoo is <b>at the top</b>! In the real world the four giants work just like this, <b>all together and without ever stopping</b>. Even now, inside you.

'Evviva!'
'Hooray!'

<b>Clac!</b> Da vicinissimo si è svegliato un altro gigante. È <b>la forza più forte dell’universo!</b> Secondo te, come si chiama?
<b>Clack!</b> Up close another giant woke up. It’s <b>the strongest force in the universe!</b> What do you think it’s called?

[['Megaforza Galattica'],['Supercolla Cosmica'],['Forza forte',1]]
[['Galactic Megaforce'],['Cosmic Superglue'],['Strong force',1]]

Si chiama… <b>forza forte</b>! Forza + forte, tutto qui. È la stessa che lega i quark con i [[glu|gluoni]].
It’s called… the <b>strong force</b>! Strong + force, that’s all. It’s the same one that binds quarks with [[glu|gluons]].

Un <b>protone</b>! A trasformarlo è stato un gigante molto più debole di quello forte. Secondo te, <b>come si chiama?</b>
A <b>proton</b>! The giant that changed it is much weaker than the strong one. <b>What do you think it’s called?</b>

[['Forza Pigrona'],['Forza debole',1],['Forza Budino']]
[['Lazybones Force'],['Weak force',1],['Pudding Force']]

Si chiama… <b>forza debole</b>! Forza + debole: ormai conosci il trucco.
It’s called… the <b>weak force</b>! Weak + force: you know the trick by now.

La forza debole è l’unica che cambia un tipo di quark in un altro. E senza di lei non avremmo il Sole.
The weak force is the only one that changes one type of quark into another. And without it we wouldn’t have the Sun.

'Indovinato! ':'Bel nome, ma è molto più facile! '
'You got it! ':'Great name, but it’s much simpler! '

'Ah ah, avanti!'
'Ha ha, next!'
'''

pairs = [b.split('\n') for b in PAIRS.strip().split('\n\n')]
bad = [p for p in pairs if len(p) != 2] + [p[0] for p in pairs if len(p) == 2 and p[0] not in s]
if bad:
    raise SystemExit('pairs not found in the Italian game:\n' + '\n'.join(map(str, bad)))
# longest first, all in one pass: no translation can be translated again
d = dict(pairs)
s = re.sub('|'.join(re.escape(k) for k in sorted(d, key=len, reverse=True)), lambda m: d[m[0]], s)

# nothing Italian may survive outside comments and code identifiers
body = re.sub(r'<style>.*?</style>|/\*.*?\*/|<!--.*?-->', '', s, flags=re.S)
left = [l for l in re.findall(r"'[^'\n]*'|`[^`\n]*`|>[^<\n]+<", body)
        if re.search(r"[àèéìòù]|\b(il|lo|la|gli|una|uno|di(?= [a-z])|del|della|dei|delle|che|con|sono|questo|questa|premuto|scontri|missione|peso|carica)\b", l, re.I) and '=>' not in l]
if left:
    raise SystemExit('still in Italian:\n' + '\n'.join(left))

(ROOT / 'particelle/en').mkdir(exist_ok=True)
(ROOT / 'particelle/en/index.html').write_text(s)
print('particelle/en/index.html', len(s))
