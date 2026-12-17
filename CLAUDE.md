# edu: regole per ogni modifica

Sito pubblico: https://mariomele.github.io/edu/. Pagine singole, italiano + `en/`.

In ogni app ci sono sempre, e non si tolgono:
- il tasto giallo con la M occhialuta che torna alla home edu, nella stessa lingua;
- in fondo, «Un progetto di Mario Mele» / «A project by Mario Mele», con link a https://mariomele.com/;
- favicon, icona per il telefono, immagine social (OG) 1200x630 con la fascia della firma in basso.

Li mettono gli script, non si scrivono a mano. Il pezzo fra `<!--edu-->` e `<!--/edu-->` si riscrive da solo.

## Dopo aver cambiato o rigenerato un'app
`python3 tools/firma.py`. Vale anche se la pagina arriva da una cartella fuori da edu (Bit, Candor, Cipolla, Scacchi): copiarla cancella tasto e firma, lo script li rimette.
`elementi/en` e `particelle/en` si generano con `tools/elementi_en.py` e `tools/particelle_en.py`: prima quelli, poi `firma.py`.

## App nuova
1. Cartella con `index.html` (e `en/index.html`), un `<footer>`, un `<link rel="icon">`, `og.png` con gli ultimi 48 pixel in basso liberi.
   L'icona la fa `tools/icone.py`: aggiungere il personaggio del gioco a `ICONE`, sempre con gli occhiali di Mario, e lanciarlo. Non rimettere le icone vecchie copiando un'app da fuori.
2. `tools/firma.py`: aggiungerla a `LOGO` (davanti a cosa va il tasto) o a `CANVAS` se è a tutto schermo.
3. `tools/og.py`: colori della fascia in `FASCIA`.
4. `tools/home.py`: copertina e scheda in `P`, un posto su uno scaffale in `S`, frase e materia in `TESTI` (la frase che vedono tutti incuriosisce e non dice mai «per bambini», per non escludere i ragazzi), la scheda per i genitori in `SCHEDE` (il gioco in due frasi, che cosa si impara, una domanda da fare dopo, le fonti dichiarate nel gioco) e i simboli in `FATTI` (chi gioca, quanto si legge, quanto è grande, tre abilità; niente età, solo cose verificate nel gioco) e una frase d'invito in `INVITI` (il sottotitolo che cambia), in italiano e in inglese.
5. Lanciare `python3 tools/home.py`, `python3 tools/og.py`, `python3 tools/firma.py`.

La home non si modifica a mano: la scrive `tools/home.py`. Si chiama «Mario Mele Edu», con i colori e il carattere di mariomele.com; il segno è la M del sito con gli occhiali di Mario (`emme()`): da lì escono testata, favicon, icona per il telefono e immagine social. `python3 tools/og.py home` rifà solo le immagini della home.
La guida per metterla sul telefono è in `INSTALLA`. Copertina e OG della Sala Giochi sono ritagliate dai giochi veri: comando in cima a `tools/sala.mjs`.

## Immagine social cambiata
`python3 tools/og.py <app>`, poi alzare `OGV` in `tools/firma.py` e rilanciarlo (per la home: `python3 tools/og.py home` e il `?v=` in `tools/home.py`).

## Prima di salvare
`python3 tools/firma.py --check` dice che cosa manca. Lo fa anche il pre-commit, che blocca il commit: correggere, mai saltarlo con `--no-verify`. In una copia nuova della repo: `git config core.hooksPath tools/hooks`.
Più chat possono lavorare qui insieme: nel commit solo i propri file. Pubblicare (push) solo con l'ok dell'utente.

## Lavori sui giochi
Per ogni lavoro di sviluppo di un gioco, caricare prima la skill `gamedev:router` e seguire la skill che indica. Le regole di questo file valgono comunque.
