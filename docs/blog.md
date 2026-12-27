# Articoli del blog: come si aggiungono

Guida tecnica. Il piano editoriale e i dati di ricerca non stanno in questo repository, che è pubblico.

## Aggiungere un articolo

1. `content/blog/posts/<slug>.js`: copiate la struttura di `commissioni-booking.js`.
2. `content/blog/index.js`: importatelo e aggiungetelo all'elenco `posts`.
3. `content/blog/kept.js`: aggiungete lo slug in fondo.
4. Collegatelo da almeno una pagina: campo `posts` del settore (`content/v2/sectors.js`) o della soluzione (`content/v2/solutions.js`), con il loro `updated`.
5. `date` è il giorno di pubblicazione, `updated` quello dell'ultima revisione vera del testo.

Un solo articolo alla volta ha `featured` (etichetta breve): è quello in evidenza nell'indice. Spostatelo sul nuovo articolo solo se ha uno strumento o vale più del precedente.

## Campi del modello breve

| Campo | Contenuto |
| --- | --- |
| `answer` | 40–60 parole con una cifra o una regola, più il primo invito (`#ancora` nella pagina) |
| `sectors` | slug dei settori, per il filtro dell'indice |
| `featuredImage`, `imageAlt`, `imageCredit` | foto vera da `agriaImage(chiave)`; la voce sta in `content/agria/image-credits.json` e in `scripts/images.config.json` |
| `form` | `sector` e `goal`, valori di `lib/contact/fields.js`: saltano le domande a cui la pagina ha già risposto |
| `faq` | tre domande |
| `closing` | la richiesta concreta sopra il modulo finale |
| `sources` | fonti aperte davvero, con la data del controllo |

Nel corpo, accanto alle stringhe, si usano i blocchi di `components/v2/blog/Blocks.jsx`: `steps`, `table`, `photo`, `scene`, `tool`, `case`, `cta`, `invite`.

Tutti gli articoli seguono questo modello (dal 27/12/2026). Il vecchio formato lungo, senza `answer`, non si usa più.

## Immagini

- In copertina e in elenco va sempre una **foto vera** da Unsplash, con licenza gratuita (non Unsplash+), mai un disegno.
- Nel testo almeno un'altra foto vera (`photo`), legata a quello che si sta dicendo. Le scene illustrate (`scene`) restano, con i colori di Agria, ma non sostituiscono le foto.
- Niente foto già usate altrove sul sito, niente marchi leggibili, niente luoghi che non c'entrano con l'Italia o con il settore.
- Aprite la pagina della foto su unsplash.com per prendere indirizzo, autore e collegamento, poi aggiungete la voce ai due file indicati sopra.

## Regole di testo

- «Voi», frasi complete, 450–900 parole più tabelle ed esempi. Il titolo è la domanda del cliente, con le sue parole.
- Quattro inviti: nel riquadro nero della risposta, un `invite` dopo la prima tabella utile, un `cta` verso la pagina del servizio, il modulo in fondo. Mai due nella stessa sezione.
- Le scene portano già la scritta «Esempio illustrativo»: non ripetetela nel titolo. Una regola vera va in una tabella, non in una scena.
- I prezzi si importano da `content/v2/prices.js`, mai scritti a mano.
- Ogni numero ha una fonte apribile. Se due fonti si contraddicono, il numero si toglie.
- Gli esempi inventati portano la scritta «Esempio illustrativo». I casi veri usano solo dati già pubblicati nella pagina del progetto.
- Nessuna promessa di risultato, nessun nome di concorrente, nessuna parola vietata da `scripts/verify-copy.mjs`.
- Firma: Matteo Garuzzo, automatica (`components/v2/blog/Byline.jsx`).

## Controlli prima di aprire la richiesta di unione

```
NEXT_PUBLIC_SITE_URL=https://agriasystem.com npm run build
npx next start -p 3107
node scripts/verify-copy.mjs
node scripts/verify-fields.mjs
node scripts/verify-migration.mjs
node scripts/verifica-produzione.mjs http://localhost:3107
```

Se la build non raggiunge Google Fonts, usate `scripts/font-prova.js` (istruzioni in testa al file).

In locale `/promo/brochure.pdf` non passa: dipende da Agria Commercial e si controlla solo in produzione. Guardate sempre l'articolo e l'indice a 390 e a 1366 px.
