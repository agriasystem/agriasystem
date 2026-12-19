# Rifacimento agriasystem.com — Fase A, testi v1

Documento da approvare prima di scrivere codice. Data: 19 dicembre 2026. Branch: `rifacimento-2027`.

**Come leggerlo**

- I testi tra virgolette o in elenco sono quelli che finiranno sul sito, così come sono.
- `[DATO DA INSERIRE: …]` segna un'informazione che manca. L'elenco completo è al capitolo 9.
- **[CG]** segna un fatto che sul sito diventa una promessa contrattuale: sta per **[DA ALLINEARE ALLE CONDIZIONI GENERALI]**. L'elenco completo è al capitolo 9.
- Le decisioni che servono da Matteo sono raccolte al capitolo 10.
- In questo documento non c'è nessun prezzo e nessuna cifra diversa da quelle ammesse dal Prompt 38.

**Indice**

1. Mappa del sito e redirect
2. Corrispondenza reference → Agria
3. Elementi comuni: navbar, megamenu, footer, modulo, WhatsApp, CTA
4. Home
5. Settori
6. Servizi e Agria Care
7. Soluzioni
8. Progetti, Su di noi, Contatti, blog, `llms.txt`
9. Foto, dati da inserire, punti da allineare alle condizioni generali
10. Decisioni che servono prima della Fase B

---

## 1. Mappa del sito e redirect

### 1.1 Mappa definitiva (Fase 1)

| Pagina | URL | Stato | Sitemap |
|---|---|---|---|
| Home | `/` | rifatta | sì |
| Settori (indice) | `/settori` | rifatta | sì |
| Strutture ricettive | `/settori/strutture-ricettive` | nuovo indirizzo | sì |
| Settore vitivinicolo | `/settori/cantine` | rifatta | sì |
| Frantoi e aziende olivicole | `/settori/frantoi` | rifatta | sì |
| Ristorazione | `/settori/ristorazione` | rifatta | sì |
| Servizi e soluzioni (indice) | `/servizi` | rifatta | sì |
| Sviluppo siti web | `/servizi/sviluppo-siti-web` | nuovo indirizzo | sì |
| Sviluppo e-commerce | `/servizi/sviluppo-ecommerce` | nuovo indirizzo | sì |
| Chatbot e integrazioni AI | `/servizi/chatbot-e-integrazioni-ai` | nuovo indirizzo | sì |
| Gestionali e software | `/servizi/gestionali-e-software` | nuova | sì |
| SEO, GEO e AEO | `/servizi/seo-geo-aeo` | nuova | sì |
| Agria Care | `/servizi/agria-care` | nuova | sì |
| Aumentare le prenotazioni dirette | `/soluzioni/prenotazioni-dirette` | nuovo indirizzo | sì |
| Vendere vino e olio online e ai ristoranti | `/soluzioni/vendita-online-e-horeca` | nuova | sì |
| Rispondere ai clienti a ogni ora | `/soluzioni/assistente-ai` | rifatta | sì |
| Collegare il sito al gestionale | `/soluzioni/collegare-gestionale-e-sito` | rifatta | sì |
| Passare da Excel a un gestionale | `/soluzioni/da-excel-a-gestionale` | nuova | sì |
| Progetti | `/progetti` | rifatta | sì |
| Agriturismo La Mora | `/progetti/agriturismo-la-mora` | nuova | sì |
| Il Ristorantino della Carne | `/progetti/il-ristorantino-della-carne` | nuova | sì |
| Su di noi | `/su-di-noi` | nuovo indirizzo | sì |
| Contatti | `/contatti` | rifatta | sì |
| Blog | `/blog` e 13 articoli | solo grafica | sì |
| Privacy policy, cookie policy | come oggi | testo aggiornato (Prompt 38, punto 10) | come oggi |
| Note legali, termini, crediti immagini | come oggi | invariati | come oggi |
| Promo | `/promo`, `/promo/brochure.pdf` | invariata | no |
| Design system | `/design-system` | aggiornato alla v2 | no |
| File per le IA | `/llms.txt` | nuovo | no (file di testo) |

Totale pagine indicizzabili nuove o rifatte: 23, più il blog.

Non esiste una pagina indice `/soluzioni`: le soluzioni si raggiungono dal megamenu, dall'indice `/servizi` e dalle pagine settore e servizio. Nelle briciole di pane la voce "Soluzioni" porta a `/servizi#soluzioni`.

### 1.2 Redirect nuovi (301, una sola risposta)

| Da | A |
|---|---|
| `/settori/hospitality` | `/settori/strutture-ricettive` |
| `/servizi/digital-presence` | `/servizi/sviluppo-siti-web` |
| `/servizi/digital-commerce` | `/servizi/sviluppo-ecommerce` |
| `/servizi/digital-automation` | `/servizi/chatbot-e-integrazioni-ai` |
| `/soluzioni/gestione-richieste` | `/soluzioni/prenotazioni-dirette` |
| `/azienda` | `/su-di-noi` |

### 1.3 Regole esistenti in `lib/migration.js`, ripuntate senza catene

Le costanti e le destinazioni vecchie cambiano valore. Nessuna regola passa da un indirizzo che a sua volta reindirizza.

| Regole esistenti | Destinazione oggi | Destinazione nuova |
|---|---|---|
| `/servizi/ecommerce-shopify`, `/servizi/wine-club`, `/blog/shopify-velocita-conversioni`, `/blog/wine-club-revenue-ricorrente-fedelta` | `/servizi/digital-commerce` | `/servizi/sviluppo-ecommerce` |
| `/servizi/siti-web-contatti`, `/servizi/restyling-ottimizzazione`, `/servizi/consulenza-strategica`, `/servizi/brand-identity` | `/servizi/digital-presence` | `/servizi/sviluppo-siti-web` |
| `/servizi/seo-geo-strategy` | `/servizi/digital-presence` | `/servizi/sviluppo-siti-web` (proposta: `/servizi/seo-geo-aeo`, decisione 10.3) |
| `/servizi/automazioni-ai`, `/blog/email-marketing-sequenze-automatiche-cantina-visitatori`, `/blog/agenti-ai-processo-commerciale`, `/blog/agente-ai-reparto-commerciale` | `/servizi/digital-automation` | `/servizi/chatbot-e-integrazioni-ai` |
| `/servizi/software-ai-su-misura` | `/servizi/digital-automation` | `/servizi/chatbot-e-integrazioni-ai` (proposta: `/servizi/gestionali-e-software`, decisione 10.3) |
| `/settori/wine-hospitality-agriturismi` | `/settori/hospitality` | `/settori/strutture-ricettive` |
| `/chi-sono`, `/metodo` e le quattro pagine sotto `/metodo` | `/azienda` | `/su-di-noi` |
| `/portfolio` | `/settori` | `/progetti` (proposta, decisione 10.3; oggi `/settori`) |
| tutte le altre | invariate | invariate |

Le regole 410 (`GONE`, `GONE_PREFIXES`) restano identiche.

**Test nuovo** (`scripts/verify-migration.mjs`): percorre ogni regola di `REDIRECTS`, sul dominio nuovo e sui due vecchi, e verifica che la prima risposta sia un 301 e che la destinazione risponda 200 senza altri salti.

### 1.4 Sitemap, robots, IndexNow

- `sitemap.xml`: le pagine della colonna "Sitemap" con "sì", con la data reale dell'ultima modifica.
- `robots.txt`: come oggi, con i nuovi indirizzi.
- Piano IndexNow in `scripts/indexnow-piani/`, da preparare dopo l'unione su `main`: tutti gli URL nuovi, i sei URL vecchi che reindirizzano e le pagine rifatte. Mai con `--force`.

---

## 2. Corrispondenza reference → Agria

Legenda: **R** = sezione della pagina finsweet; **A** = sezione Agria che la riproduce.

### 2.1 Home (finsweet.com/)

| R | A | Dove | Cosa cambia |
|---|---|---|---|
| Navbar scura staccata dal bordo, logo, voci, due bottoni | Navbar Agria | tutte le pagine | Voci: Settori, Servizi e Soluzioni, Progetti, Su di noi. Bottoni: WhatsApp (bianco) e "Parliamo del vostro progetto →" (accento). Nessun "Log in". |
| Megamenu a pannelli con tessere e scheda caso studio | Megamenu "Settori" e "Servizi e Soluzioni" | tutte le pagine | Due pannelli invece di tre. La scheda in evidenza mostra un progetto nostro. |
| Hero centrato con titolo, paragrafo, due bottoni | Hero home | `/` | Testi nostri. Bottoni: modulo e WhatsApp. |
| Riquadro video "Watch our work" | Riquadro vetrina | `/` | Nessun video: illustrazione a tratto, schermate vere dei due progetti e quattro tessere che fluttuano. Bottone "Guardate i progetti →". |
| Fila di loghi dei clienti | Fascia "Per chi lavoriamo" | `/` | Nessun logo: quattro tessere con i settori. |
| Due righe caso studio con "prodotti usati" e bottone portfolio | Due schede progetto grandi | `/` | Al posto dei prodotti usati, il riquadro "Cosa abbiamo fatto" con i tag dei servizi. |
| Griglia servizi con etichetta, titolo e 9 schede | Sezione servizi, 6 tessere | `/` | Colonna di testo fissa a sinistra, griglia 2×3 a destra. Sesta tessera: Agria Care. |
| — | Demo "Come lavora l'assistente" | `/` | Sezione nostra, senza equivalente. Prende il posto della griglia prodotti. |
| Griglia prodotti (8 schede) | Schema "Come colleghiamo i vostri strumenti" | `/` | Non abbiamo prodotti: nello stesso punto mostriamo lo schema dei collegamenti. |
| — | "Siamo la scelta giusta se…" | `/` | Sezione nostra, in tessere. |
| Carosello citazioni | Citazioni | `/` | Con zero citazioni la sezione non compare; con una, blocco singolo senza frecce. |
| Sezione cultura con fila di foto | "Chi c'è dietro" | `/` | Foto del nostro servizio, in bianco e nero. Nessun annuncio di lavoro, nessuna cifra. |
| CTA finale a due schede (Agency, Products) | CTA finale a due schede | tutte le pagine | Sinistra: modulo breve. Destra: WhatsApp. |
| Footer a pannelli | Footer a pannelli | tutte le pagine | Quattro pannelli (voci grandi, servizi, progetti, contatti e legale). Niente badge, niente loghi clienti. |

### 2.2 Pagina servizio (finsweet.com/agency/web-development)

| R | A | Dove | Cosa cambia |
|---|---|---|---|
| Briciole di pane, H1 centrato, paragrafo, due bottoni | Hero servizio | `/servizi/[slug]` | Bottoni: modulo e WhatsApp. |
| Fila di loghi | — | — | Tolta. |
| Blocco di testo "What is … ?" | "Cos'è …?" a due colonne | `/servizi/[slug]` | Risposta diretta di 40–60 parole. |
| Blocchi citazione alternati | — | — | Tolti: non abbiamo citazioni. Al loro posto "Per chi è". |
| Blocco funzioni con schermate e 6 tessere icona | I livelli, in tessere bianche su fascia chiara | `/servizi/[slug]` | La situazione è il titolo, il nome del pacchetto è l'etichetta. |
| Griglia "Specialized …" (9 schede) | "Cosa si può aggiungere" | `/servizi/[slug]` | Tessere piccole, senza link. |
| "How we build": 4 passi numerati | "Come lavoriamo": 5 passi | `/servizi/[slug]` | Analisi, proposta scritta, sviluppo, revisioni, consegna. |
| Banner "We migrate from any platform" | Riquadro Agria Care del servizio | `/servizi/[slug]` | Dice cosa include il Care e se è facoltativo o obbligatorio. |
| Citazione con immagine | Progetto collegato | `/servizi/[slug]` | Scheda progetto, dove c'è. |
| FAQ (7 domande) | FAQ (4–6 domande) | `/servizi/[slug]` | Con dati strutturati `FAQPage`. |
| CTA finale con due bottoni | CTA a due schede | `/servizi/[slug]` | Modulo già compilato sull'obiettivo della pagina. |

Lo stesso modello, con le sezioni nell'ordine del Prompt 38, regge le pagine settore (`/settori/[slug]`) e soluzione (`/soluzioni/[slug]`).

### 2.3 Portfolio (finsweet.com/agency/portfolio)

| R | A | Dove | Cosa cambia |
|---|---|---|---|
| Briciole di pane, H1 centrato, bottone | Hero progetti | `/progetti` | Un bottone: modulo. |
| Fila di loghi | Fascia dei settori | `/progetti` | Le stesse quattro tessere della home. |
| Pannello filtri con 29 etichette | — | — | Tolto: con due progetti un filtro non serve. |
| Griglia di 47 schede | Griglia a due colonne, due schede | `/progetti` | Schermata grande, pannello con nome, freccia e tag. Tutta la scheda è cliccabile. |
| CTA finale con immagine | CTA a due schede | `/progetti` | Come nel resto del sito. |

### 2.4 Pagina progetto (finsweet.com/portfolio/tripworks)

| R | A | Dove | Cosa cambia |
|---|---|---|---|
| Barra "All Projects" | Barra "← Tutti i progetti" | `/progetti/[slug]` | Uguale nella forma. |
| Nome enorme, descrizione, riga dati (anno, servizi), bottone sito | Nome enorme, due righe, riga "Servizi" con i tag | `/progetti/[slug]` | Senza anno. Il link al sito scende in fondo. |
| Immagine di copertina | Pannello con la schermata principale | `/progetti/[slug]` | Schermata vera. |
| Frase di sintesi | Frase-manifesto in H2, "Cosa abbiamo fatto" | `/progetti/[slug]` | Seguita da 5–6 fatti in tessere. |
| "Pages preview" con schermate e didascalie | "Anteprima delle pagine" | `/progetti/[slug]` | Riusa i tour di `components/agria/progetti`: schermate vere con i punti numerati. |
| "Before / After" | — | — | Tolto: non mostriamo il sito di prima. |
| — | Striscia "In breve" | `/progetti/[slug]` | Tre fatti con fonte e data. |
| "More work": griglia degli altri progetti | "L'altro progetto" | `/progetti/[slug]` | Una scheda sola. |
| CTA finale | Link "Visitate il sito →" e CTA a due schede | `/progetti/[slug]` | — |

### 2.5 Contatti (finsweet.com/agency/sales)

| R | A | Dove | Cosa cambia |
|---|---|---|---|
| Pannello diviso: a sinistra logo e titolo, a destra il modulo | Pannello diviso | `/contatti` | A sinistra simbolo Agria in tessera bianca, H1 in due toni, sottotitolo, tre passi. A destra il modulo a due passi. |
| Modulo a cinque campi con bottone a tutta larghezza | Modulo a due passi | `/contatti` | Passo 1 a tessere, passo 2 con i campi. Stesso invio di oggi. |
| Riga di consenso con link privacy | Riga privacy e avviso reCAPTCHA | `/contatti` | Come oggi. |
| Pannello di successo con link a un caso studio | Messaggio dopo l'invio | `/contatti` | Grazie, tre passi, WhatsApp, link al progetto del settore. |

### 2.6 Su di noi (finsweet.com/company)

| R | A | Dove | Cosa cambia |
|---|---|---|---|
| H1 grande a sinistra con tre paragrafi grandi e illustrazione | H1 e tre paragrafi grandi | `/su-di-noi` | Decorazione con il simbolo solo se esiste il vettoriale (oggi non c'è: vedi 9.2). |
| "Our Mission" con foto del gruppo | Foto di gruppo grande, in bianco e nero | `/su-di-noi` | Senza titolo "missione". |
| "Quick Facts": tessere con cifre | "Come lavoriamo": cinque tessere | `/su-di-noi` | Fatti di metodo, nessuna cifra. |
| Riga icone dei prodotti | — | — | Tolta. |
| Schede dei servizi | Fila breve dei sei servizi | `/su-di-noi` | Solo titolo e link. |
| Schede dei prodotti, sezione sicurezza | — | — | Tolte. |
| Blog: ultimi articoli | Approfondimenti: tre articoli | `/su-di-noi` | — |
| Cultura: collage di foto | I tre fondatori | `/su-di-noi` | Ritratto, nome, ruolo, una riga. |
| CTA finale a due schede | CTA a due schede | `/su-di-noi` | — |

---

## 3. Elementi comuni

### 3.1 Navbar

- Logo Agria System (porta alla home).
- Voci: **Settori** · **Servizi e Soluzioni** · **Progetti** · **Su di noi**.
- Bottone secondario: "WhatsApp" (`cta: navbar-whatsapp`).
- Bottone principale: "Parliamo del vostro progetto →" (`cta: navbar`). Apre il pannello laterale con il modulo.
- Su mobile: logo, bottone "Menu". Dentro il menu: le quattro voci, le prime due a fisarmonica; in basso, fissi, "Parliamo del vostro progetto →" e "WhatsApp".
- Etichette per chi usa lo screen reader: "Apri il menu", "Chiudi il menu", "Vai alla home di Agria System".

### 3.2 Megamenu "Settori"

Titolo di colonna: **Settori**

| Titolo | Riga |
|---|---|
| Strutture ricettive | Agriturismi, hotel, B&B, masserie, relais e strutture con spa. |
| Settore vitivinicolo | Cantine e aziende vitivinicole che vendono vino e accolgono visitatori. |
| Frantoi e aziende olivicole | Frantoi e aziende che vendono olio a privati, negozi e ristoranti. |
| Ristorazione | Ristoranti, trattorie, osterie e pizzerie. |

Scheda in evidenza, a destra (cambia con il settore su cui si passa):

- Strutture ricettive → etichetta "PROGETTO", titolo "Agriturismo La Mora, Assisi", riga "Prenotazione diretta dal sito, in quattro lingue.", link "Guardate il progetto →".
- Ristorazione → etichetta "PROGETTO", titolo "Il Ristorantino della Carne, Milano", riga "Sito, menù dal QR e pannello del titolare.", link "Guardate il progetto →".
- Settore vitivinicolo e frantoi → nessun progetto: la scheda mostra "Tutti i settori →" verso `/settori`.

Link in fondo: "Tutti i settori" · "Parliamo del vostro progetto →" (`cta: megamenu`).

### 3.3 Megamenu "Servizi e Soluzioni"

Titolo di colonna: **Servizi**

| Etichetta | Titolo | Riga |
|---|---|---|
| DIGITAL PRESENCE | Sviluppo siti web | Un sito che porta richieste e prenotazioni dirette. |
| DIGITAL COMMERCE | Sviluppo e-commerce | Vendete online, in Italia e all'estero. |
| DIGITAL AUTOMATION | Chatbot e integrazioni AI | Risposte ai clienti a ogni ora, dati che passano da soli. |
| DIGITAL SOFTWARE | Gestionali e software | Il lavoro che oggi fate su Excel, in un unico strumento. |
| DIGITAL VISIBILITY | SEO, GEO e AEO | Fatevi trovare su Google e sulle IA. |
| AGRIA CARE | Assistenza e manutenzione | Il sistema resta acceso, sicuro e aggiornato. |

Titolo di colonna: **Soluzioni**

| Titolo | Riga |
|---|---|
| Aumentare le prenotazioni dirette | Più ospiti dal vostro sito, meno commissioni ai portali. |
| Vendere vino e olio online e ai ristoranti | Un negozio per i privati, un listino riservato per chi compra all'ingrosso. |
| Rispondere ai clienti a ogni ora | Un assistente che risponde subito, in più lingue. |
| Collegare il sito al gestionale | I dati passano da soli, senza ricopiarli. |
| Passare da Excel a un gestionale | Un solo strumento al posto di fogli e quaderni. |

Link in fondo: "Tutti i servizi" · "Parliamo del vostro progetto →" (`cta: megamenu`).

Voce predisposta e nascosta per la Fase 2: **Strumenti gratuiti** (`hidden: true` in `content/v2/navigation.js`).

### 3.4 Footer

**Pannello scuro**

- Voci grandi: Settori · Servizi · Progetti · Su di noi. "Settori" è nella tessera chiara con la freccia.
- Logo Agria System in basso.

**Pannello "SERVIZI"**

- Sviluppo siti web
- Sviluppo e-commerce
- Chatbot e integrazioni AI
- Gestionali e software
- SEO, GEO e AEO
- Agria Care
- Bottone: "Parliamo del vostro progetto →" (`cta: footer`)

**Pannello "PROGETTI"**

- Miniatura e nome: Agriturismo La Mora
- Miniatura e nome: Il Ristorantino della Carne
- Link: "Tutti i progetti →"

**Pannello "CONTATTI E LEGALE"**

- WhatsApp e telefono: +39 366 344 5417
- Perugia, Italia
- Blog
- Privacy policy · Cookie policy · Termini e condizioni · Note legali · Crediti fotografici

**Riga finale**

- A sinistra: "© 2026 Agria System · P.IVA 04006460549" (l'anno si aggiorna da solo).
- A destra: "Agria System · Perugia".

La partita IVA resta nel footer perché è un obbligo di legge per chi ha partita IVA. Niente link "Preferenze cookie".

### 3.5 Barra mobile in basso

- "Parliamo del progetto" (`cta: mobile-bar`) · "WhatsApp" (`cta: mobile-bar-whatsapp`).
- Si nasconde quando il modulo è in vista o il pannello laterale è aperto, così non copre il bottone di invio.

### 3.6 Modulo a due passi

Un solo componente, in tre forme: pagina `/contatti`, pannello laterale, scheda sinistra della CTA finale.

**Titolo del pannello laterale e della scheda**: "Parliamo del vostro progetto"

**Passo 1 di 2 — "Di cosa avete bisogno?"**

Domanda 1: "In che settore lavorate?"

| Tessera | Riga piccola | Valore inviato (invariato) |
|---|---|---|
| Strutture ricettive | Agriturismi, hotel, B&B | `Hospitality` |
| Ristorazione | Ristoranti, trattorie, pizzerie | `Ristorazione` |
| Cantina | Cantine e aziende vitivinicole | `Cantina / Vitivinicolo` |
| Frantoio | Frantoi e aziende olivicole | `Frantoio / Olivicolo` |
| Altro | — | `Altro` |

Domanda 2: "Qual è il vostro obiettivo?"

| Tessera | Valore inviato (nuovo elenco dei servizi) |
|---|---|
| Più prenotazioni dirette | `Sviluppo siti web` |
| Vendere online | `Sviluppo e-commerce` |
| Rispondere ai clienti | `Chatbot e integrazioni AI` |
| Un gestionale | `Gestionali e software` |
| Farsi trovare su Google e sulle IA | `SEO, GEO e AEO` |
| Assistenza al sito che ho | `Agria Care` |
| Non lo so ancora | `Non ancora definito` |

- Bottone: "Avanti →"
- Errori: "Scegliete il settore della vostra azienda." · "Scegliete un obiettivo."
- Riga sotto: "Potete cambiare tutto anche dopo, al telefono."

**Passo 2 di 2 — "Come vi ricontattiamo?"**

| Campo | Etichetta | Note |
|---|---|---|
| nome | Nome | obbligatorio |
| cognome | Cognome | obbligatorio |
| azienda | Azienda | obbligatorio; segnaposto "Il nome della vostra azienda" |
| email | Email | obbligatorio |
| telefono | Numero di telefono | obbligatorio, con prefisso |
| tempistica | Quando vorreste partire? | le cinque voci di oggi |
| preferenza | Come preferite essere ricontattati? | "Essere richiamati" (predefinita) · "Ricevere informazioni via email" |
| messaggio | Volete aggiungere qualcosa? | facoltativo; segnaposto "Es. abbiamo già un sito, usiamo un gestionale, vorremmo partire dalla prossima stagione…" |
| privacy | "Ho letto l'Informativa privacy e acconsento al trattamento dei miei dati per essere ricontattato in merito alla richiesta inviata." | come oggi |

- Bottoni: "← Indietro" · "Inviate la richiesta →" · durante l'invio "Invio in corso…"
- Avviso reCAPTCHA: come oggi.
- Messaggi d'errore dei campi: come oggi.
- Errore di invio: "Non siamo riusciti a inviare la richiesta. Riprovate tra qualche istante, oppure scriveteci su WhatsApp."
- Senza JavaScript: "Per inviare il modulo serve JavaScript attivo nel browser. Potete scriverci su WhatsApp al +39 366 344 5417."

La tempistica resta nel passo 2 perché Agria Commercial la riceve nella descrizione, come oggi. Se preferite un modulo più corto, si può togliere dal modulo e inviare "Da definire" (decisione 10.5).

**Dopo l'invio**

- Titolo: "Grazie, [nome]. Vi richiamiamo noi."
- Riga: "La vostra richiesta è arrivata a una persona del nostro gruppo." `[DATO DA INSERIRE: entro quanto richiamiamo, se Matteo vuole scriverlo]`
- I tre passi:
  1. **Ci avete scritto.** La richiesta è registrata.
  2. **Vi richiamiamo noi.** Parliamo di come lavorate oggi e di cosa vi serve.
  3. **Vi mandiamo la proposta scritta.** Perimetro, tempi e condizioni, nero su bianco.
- Bottone: "Intanto scriveteci su WhatsApp"
- Link al progetto del settore scelto:
  - Strutture ricettive: "Guardate cosa abbiamo fatto per l'Agriturismo La Mora →"
  - Ristorazione: "Guardate cosa abbiamo fatto per Il Ristorantino della Carne →"
  - Altri settori: "Guardate i nostri progetti →"

**Passo 1 già compilato**

| Pagina di partenza | Settore | Obiettivo |
|---|---|---|
| `/settori/strutture-ricettive` | Strutture ricettive | — |
| `/settori/cantine` | Cantina | — |
| `/settori/frantoi` | Frantoio | — |
| `/settori/ristorazione` | Ristorazione | — |
| `/servizi/sviluppo-siti-web` | — | Più prenotazioni dirette |
| `/servizi/sviluppo-ecommerce` | — | Vendere online |
| `/servizi/chatbot-e-integrazioni-ai` | — | Rispondere ai clienti |
| `/servizi/gestionali-e-software` | — | Un gestionale |
| `/servizi/seo-geo-aeo` | — | Farsi trovare su Google e sulle IA |
| `/servizi/agria-care` | — | Assistenza al sito che ho |
| `/soluzioni/prenotazioni-dirette` | Strutture ricettive | Più prenotazioni dirette |
| `/soluzioni/vendita-online-e-horeca` | — | Vendere online |
| `/soluzioni/assistente-ai` | — | Rispondere ai clienti |
| `/soluzioni/collegare-gestionale-e-sito` | — | Un gestionale |
| `/soluzioni/da-excel-a-gestionale` | — | Un gestionale |
| `/progetti/agriturismo-la-mora` | Strutture ricettive | — |
| `/progetti/il-ristorantino-della-carne` | Ristorazione | — |
| tutte le altre | — | — |

### 3.7 CTA finale a due schede (uguale in tutte le pagine)

**Scheda sinistra**

- Titolo: "Parliamo del vostro progetto"
- Riga: "Due domande, poi i vostri recapiti. Vi richiamiamo noi."
- Sotto: il modulo a due passi.

**Scheda destra**

- Titolo: "Scriveteci su WhatsApp"
- Riga: "Vi risponde una persona. Raccontateci in due righe cosa vi serve: da lì fissiamo la telefonata."
- Bottone: "Aprite WhatsApp →"
- Riga piccola: "+39 366 344 5417"

Gli identificatori CTA della scheda cambiano con la pagina: `<pagina>-finale` per il modulo, `<pagina>-finale-whatsapp` per WhatsApp.

### 3.8 Messaggi WhatsApp per pagina

Base: "Buongiorno, vorrei parlare di un progetto con Agria System." Poi, tra parentesi, la pagina.

| Pagina | Testo tra parentesi |
|---|---|
| `/` | (Pagina: home) |
| `/settori` | (Pagina: settori) |
| `/settori/strutture-ricettive` | (Pagina: strutture ricettive) |
| `/settori/cantine` | (Pagina: settore vitivinicolo) |
| `/settori/frantoi` | (Pagina: frantoi e aziende olivicole) |
| `/settori/ristorazione` | (Pagina: ristorazione) |
| `/servizi` | (Pagina: servizi) |
| `/servizi/sviluppo-siti-web` | (Pagina: sviluppo siti web) |
| `/servizi/sviluppo-ecommerce` | (Pagina: sviluppo e-commerce) |
| `/servizi/chatbot-e-integrazioni-ai` | (Pagina: chatbot e integrazioni AI) |
| `/servizi/gestionali-e-software` | (Pagina: gestionali e software) |
| `/servizi/seo-geo-aeo` | (Pagina: SEO, GEO e AEO) |
| `/servizi/agria-care` | (Pagina: Agria Care) |
| `/soluzioni/prenotazioni-dirette` | (Pagina: prenotazioni dirette) |
| `/soluzioni/vendita-online-e-horeca` | (Pagina: vendere vino e olio online) |
| `/soluzioni/assistente-ai` | (Pagina: assistente AI) |
| `/soluzioni/collegare-gestionale-e-sito` | (Pagina: collegare sito e gestionale) |
| `/soluzioni/da-excel-a-gestionale` | (Pagina: da Excel a un gestionale) |
| `/progetti` | (Pagina: progetti) |
| `/progetti/agriturismo-la-mora` | (Pagina: progetto La Mora) |
| `/progetti/il-ristorantino-della-carne` | (Pagina: progetto Il Ristorantino della Carne) |
| `/su-di-noi` | (Pagina: su di noi) |
| `/contatti` | (Pagina: contatti) |
| `/blog` e articoli | (Pagina: blog) |
| pagine legali e altre | nessuna parentesi |

### 3.9 Identificatori CTA

Forma: `<pagina>-<posizione>`. Viaggiano in un campo nascosto del modulo e negli eventi, mai nell'URL.

- Comuni: `navbar`, `navbar-whatsapp`, `megamenu`, `mobile-menu`, `mobile-menu-whatsapp`, `mobile-bar`, `mobile-bar-whatsapp`, `footer`, `footer-whatsapp`, `footer-telefono`.
- Per pagina: `home-hero`, `home-hero-whatsapp`, `home-finale`, `home-finale-whatsapp`; `settore-cantine-hero`, `settore-cantine-finale`; `servizio-siti-hero`, `servizio-siti-finale`; `soluzione-prenotazioni-hero`, `soluzione-prenotazioni-finale`; `progetti-hero`, `progetto-la-mora-finale`; `su-di-noi-finale`; `contatti-modulo`; `blog-finale`. Stessa forma per le altre pagine.
- Dopo l'invio: `dopo-invio-whatsapp`.

`dettaglioProvenienza` per Agria Commercial: `"<percorso pagina> · <id CTA>"`, per esempio `"/settori/cantine · settore-cantine-finale"`, al massimo 200 caratteri.

### 3.10 Testi di servizio

- Briciole di pane: "Home", poi il nome della sezione e della pagina.
- Link per saltare al contenuto: "Vai al contenuto".
- Link esterni: "(si apre in una nuova scheda)" per lo screen reader.
- Pagina 404: titolo "Questa pagina non c'è." · riga "L'indirizzo è cambiato oppure non è mai esistito. Da qui potete ripartire." · bottoni "Tornate alla home" e "Guardate i servizi".
- Approfondimenti (titolo della sezione con gli articoli): "Approfondimenti" · link "Tutti gli articoli →".

---

## 4. Home (`/`)

**Meta title** (68 caratteri): Siti, e-commerce e AI per agriturismi, cantine, frantoi e ristoranti

**Meta description**: Agria System sviluppa siti, e-commerce, gestionali e assistenti AI per agriturismi, hotel, B&B, strutture con spa, masserie, relais, cantine, frantoi e ristoranti.

Il title supera i 60 caratteri per nominare tutti e quattro i tipi di cliente. Il marchio non è nel title: compare nella description e nei dati strutturati (decisione 10.4).

Nelle altre pagine il title ha la forma "parole cercate | Agria System": la parte prima della barra sta sempre entro 56 caratteri, così Google la mostra intera anche quando taglia il marchio.

### 4.1 Hero

Tre varianti. La 2 è quella predefinita. Sceglie Matteo.

**Variante 1**

- H1: Siti, e-commerce e assistenti AI per strutture ricettive, cantine, frantoi e ristoranti.
- Sottotitolo: Più prenotazioni e ordini diretti, meno commissioni ai portali. Colleghiamo il sito agli strumenti che usate già.

**Variante 2 (predefinita)**

- H1: Più prenotazioni e ordini diretti. Meno ore a copiare dati.
- Sottotitolo: Siti, e-commerce, gestionali e assistenti AI per strutture ricettive, cantine, frantoi e ristoranti, collegati a quello che usate già.

**Variante 3**

- H1: Sito, gestionale e pagamenti, finalmente collegati.
- Sottotitolo: Per strutture ricettive, cantine, frantoi e ristoranti: l'assistente prepara richieste, ordini e preventivi, voi confermate con un clic.

**Bottoni** (uguali nelle tre varianti)

- "Parliamo del vostro progetto →" (`home-hero`)
- "Scriveteci su WhatsApp" (`home-hero-whatsapp`)

### 4.2 Vetrina

- Illustrazione a tratto: colline, filari, ulivi, un borgo.
- Schermate vere sovrapposte: l'apertura del sito di La Mora (`desktop-lingue.webp`), il calendario di prenotazione sul telefono (`mobile-prenotazione.webp`), il menù del Ristorantino sul telefono (`mobile-qr.webp`).
- Tessere che fluttuano:
  - "Prenotazione diretta dal sito"
  - "Concierge AI attivo"
  - "Menù in 5 lingue"
  - "Allergeni aggiornati dal telefono"
- Bottone a pillola: "Guardate i progetti →" (verso `/progetti`)
- Testo alternativo dell'immagine: "Schermate dei siti dell'Agriturismo La Mora e del Ristorantino della Carne, su computer e telefono."

### 4.3 Fascia "Per chi lavoriamo"

- Etichetta al centro della linea: "Per chi lavoriamo"
- Tessere: STRUTTURE RICETTIVE · SETTORE VITIVINICOLO · FRANTOI E AZIENDE OLIVICOLE · RISTORAZIONE (ognuna porta alla sua pagina settore).

### 4.4 I due progetti

- Etichetta: PROGETTI
- H2: Due progetti online. **Apriteli e provateli.** (seconda frase in grigio)

**Scheda 1 — Agriturismo La Mora**

- Etichetta: STRUTTURE RICETTIVE · ASSISI
- Nome: Agriturismo La Mora
- Titolo: Un sito in quattro lingue che porta l'ospite fino al calendario delle prenotazioni.
- Due righe: Dal sito si scelgono le date e si arriva al calendario con prezzi e disponibilità. Un concierge AI risponde alle domande degli ospiti, a ogni ora.
- Riquadro "Cosa abbiamo fatto": SITO WEB · PRENOTAZIONI · CONCIERGE AI · SEO E GEO · QUATTRO LINGUE
- Link: "Guardate il progetto →"

**Scheda 2 — Il Ristorantino della Carne**

- Etichetta: RISTORAZIONE · MILANO
- Nome: Il Ristorantino della Carne
- Titolo: Sito, menù dal QR e pannello del titolare in un'unica piattaforma.
- Due righe: Il titolare aggiorna piatti e allergeni dal telefono, e sito e menù al tavolo cambiano insieme. Il menù si legge in cinque lingue.
- Riquadro "Cosa abbiamo fatto": SITO WEB · MENÙ DIGITALE · PANNELLO DEL TITOLARE · RECENSIONI GOOGLE
- Link: "Guardate il progetto →"

Bottone sotto le schede: "Esplora i progetti →"

### 4.5 Servizi

Colonna sinistra, fissa mentre si scorre:

- Etichetta: SERVIZI
- H2: Un pezzo alla volta, **oppure tutto insieme.** (seconda frase in grigio)
- Paragrafo: Ogni servizio funziona da solo e si collega agli altri. Partite da quello che vi serve oggi: il resto si aggiunge quando serve.
- Link: "Tutti i servizi →"

Griglia 2×3:

| Etichetta | Titolo | Riga di risultato | Bottone |
|---|---|---|---|
| DIGITAL PRESENCE | Sviluppo siti web | Un sito che porta richieste e prenotazioni dirette. | → |
| DIGITAL COMMERCE | Sviluppo e-commerce | Vendete online, in Italia e all'estero. | → |
| DIGITAL AUTOMATION | Chatbot e integrazioni AI | Risposte ai clienti a ogni ora, dati che passano da soli. | → |
| DIGITAL SOFTWARE | Gestionali e software | Il lavoro che oggi fate su Excel, in un unico strumento. | → |
| DIGITAL VISIBILITY | SEO, GEO e AEO | Fatevi trovare su Google e sulle IA. | → |
| AGRIA CARE | Assistenza e manutenzione | Il sistema resta acceso, sicuro e aggiornato. | Scopri → |

### 4.6 Demo "Come lavora l'assistente"

- Etichetta: ASSISTENTE AI
- H2: L'assistente prepara tutto. **Voi confermate con un clic.** (seconda frase in grigio)
- Paragrafo: Legge la richiesta, controlla disponibilità e listini, prepara la risposta e il link di pagamento. L'ultima parola resta a voi.
- Avviso, ben visibile sopra la demo: "Esempio animato. Mostra il flusso, non è un assistente vero."
- Schede: "Soggiorno con extra" · "Ordine da un ristorante" · "Degustazione con caparra"

**Scenario 1 — Soggiorno con extra (struttura ricettiva)**

| Passaggio | Titolo | Riga |
|---|---|---|
| 1 | Richiesta | Un ospite da Monaco chiede tre notti a giugno per due persone, con cena, degustazione ed e-bike. |
| 2 | L'assistente la legge | Riconosce date, ospiti ed extra, e risponde in tedesco. |
| 3 | Gestionale | Controlla la disponibilità e blocca la camera in attesa di conferma. |
| 4 | Pagamento | Prepara il link per la caparra, con soggiorno ed extra. |
| 5 | Confermate con un clic | Vedete il riepilogo e approvate. |
| 6 | Conferma all'ospite | L'ospite riceve la conferma con il link di pagamento. |

**Scenario 2 — Ordine da un ristorante (cantina)**

| Passaggio | Titolo | Riga |
|---|---|---|
| 1 | Richiesta | Un ristorante di Milano ordina dal listino riservato: tre etichette, più cartoni. |
| 2 | L'assistente la legge | Riconosce il cliente e applica il suo listino. |
| 3 | Gestionale | Controlla le giacenze e prepara l'ordine. |
| 4 | Pagamento | Prepara il link di pagamento con le condizioni del cliente. |
| 5 | Confermate con un clic | Vedete l'ordine e approvate. |
| 6 | Conferma al cliente | Il ristorante riceve il riepilogo e la data di spedizione. |

**Scenario 3 — Degustazione con caparra**

| Passaggio | Titolo | Riga |
|---|---|---|
| 1 | Richiesta | Una coppia in viaggio chiede una degustazione per sabato pomeriggio. |
| 2 | L'assistente la legge | Propone gli orari liberi e il tipo di degustazione. |
| 3 | Calendario | Tiene il posto nel calendario delle visite. |
| 4 | Pagamento | Prepara il link per la caparra. |
| 5 | Confermate con un clic | Vedete la prenotazione e approvate. |
| 6 | Conferma ai visitatori | Ricevono orario, indirizzo e ricevuta della caparra. |

- Link sotto la demo: "Volete vedere un assistente vero? Provate il concierge di La Mora →" (`https://www.lamoraassisi.com/`, nuova scheda)
- Link al servizio: "Chatbot e integrazioni AI →"

### 4.7 Schema "Come colleghiamo i vostri strumenti"

- Etichetta: INTEGRAZIONI
- H2: Uniamo i vostri sistemi digitali.
- Paragrafo: Costruiamo tutto da zero oppure interveniamo su un pezzo alla volta, sopra quello che usate già.
- Centro dello schema: "La vostra azienda"
- Nodi intorno, ognuno con la sua riga:

| Nodo | Riga |
|---|---|
| Sito | Richieste, prenotazioni e ordini entrano da qui. |
| Gestionale o channel manager | Disponibilità, prezzi e ordini restano allineati. |
| Pagamenti | Caparre e saldi con un link. |
| Email | Conferme e promemoria che partono da soli. |
| WhatsApp | Le richieste arrivano già pronte da leggere. |
| Assistente AI | Risponde, prepara, e passa a voi la conferma. |

- Riga sotto lo schema: Lavoriamo sopra il gestionale e il channel manager che usate già.
- Link: "Collegare il sito al gestionale →" (`/soluzioni/collegare-gestionale-e-sito`)

### 4.8 "Siamo la scelta giusta se…"

- H2: Siamo la scelta giusta **se…** (ultima parola in grigio)
- Tessere:
  1. …volete che il sito porti prenotazioni e ordini veri.
  2. …volete smettere di copiare gli stessi dati in tre programmi.
  3. …volete il codice e i dati a nome vostro.
  4. …volete parlare con chi costruisce il progetto.
  5. …volete una proposta scritta, con perimetro, tempi e condizioni.
  6. …lavorate nell'ospitalità, nel vino, nell'olio o nella ristorazione.

### 4.9 Citazioni

Compare solo se `content/v2/testimonials.js` contiene almeno una citazione. Oggi l'array è vuoto: la sezione non c'è.

- Etichetta (quando compare): DICONO DI NOI
- H2 (quando compare): Le parole di chi lavora con noi.

### 4.10 Chi c'è dietro

- Etichetta: SU DI NOI
- H2: Chi c'è dietro. **Le persone che costruiscono il vostro progetto.** (seconda frase in grigio)
- Tessera: "Sviluppiamo tutto internamente. Parlate con chi scrive il codice." · bottone "Su di noi →"
- Fila di sei foto verticali in bianco e nero (capitolo 9.1).

### 4.11 CTA finale a due schede

Come al punto 3.7. Identificatori: `home-finale`, `home-finale-whatsapp`.

---

## 5. Settori

### 5.0 Indice settori (`/settori`)

**Meta title**: Per chi lavoriamo: ospitalità, vino, olio e ristorazione | Agria System

**Meta description**: Siti, e-commerce, gestionali e assistenti AI per strutture ricettive, cantine, frantoi e ristoranti. Scegliete il vostro settore e guardate cosa possiamo fare.

- Briciole di pane: Home › Settori
- H1: Quattro settori. **Li conosciamo dall'interno.** (seconda frase in grigio)
- Sottotitolo: Lavoriamo per le strutture ricettive, nel settore vitivinicolo, per i frantoi e le aziende olivicole e per la ristorazione. Conosciamo le stagioni, i canali di vendita e gli strumenti di ognuno.
- Bottoni: "Parliamo del vostro progetto →" (`settori-hero`) · "Scriveteci su WhatsApp"

Quattro pannelli grandi, uno per settore:

| Titolo | Riga | Tipi di cliente | Link |
|---|---|---|---|
| Strutture ricettive | Più prenotazioni dirette, meno commissioni ai portali. | Agriturismi, hotel, B&B, masserie, relais, strutture con spa | Guardate la pagina → |
| Settore vitivinicolo | Vendita diretta, degustazioni prenotabili, listino per i ristoranti. | Cantine e aziende vitivinicole | Guardate la pagina → |
| Frantoi e aziende olivicole | L'olio nuovo venduto online, gli ordini di negozi e ristoranti in ordine. | Frantoi e aziende olivicole | Guardate la pagina → |
| Ristorazione | Menù dal QR, allergeni aggiornati dal telefono, schede allineate. | Ristoranti, trattorie, osterie, pizzerie | Guardate la pagina → |

Poi: le due schede progetto (come in home) e la CTA a due schede (`settori-finale`).

---

### 5.1 Strutture ricettive (`/settori/strutture-ricettive`)

**Meta title**: Siti e assistenti AI per agriturismi, hotel e B&B | Agria System

**Meta description**: Siti con prenotazione diretta, assistenti AI in più lingue e collegamento al channel manager per agriturismi, hotel, B&B, masserie, relais e strutture con spa.

**1. Hero**

- Briciole di pane: Home › Settori › Strutture ricettive
- Etichetta: PER LE STRUTTURE RICETTIVE
- H1: Più prenotazioni dirette per agriturismi, hotel e B&B.
- Sottotitolo: Un sito collegato al vostro channel manager, un assistente che risponde agli ospiti in più lingue, gli extra venduti prima dell'arrivo.
- Bottoni: "Parliamo del vostro progetto →" (`settore-strutture-ricettive-hero`) · "Scriveteci su WhatsApp"

**2. Risposta diretta**

- H2: Come si aumentano le prenotazioni dirette di una struttura ricettiva?
- Risposta (54 parole): Serve un sito che mostri prezzi e disponibilità veri e porti l'ospite fino al calendario, collegato al channel manager che usate già. Poi servono risposte immediate alle domande, in più lingue, e contenuti che Google e le IA capiscano. Agria System costruisce questi pezzi per agriturismi, hotel, B&B, masserie, relais e strutture con spa.

**3. I problemi di tutti i giorni**

- H2: Le giornate che conosciamo. **E come cambiano.** (seconda frase in grigio)

| Titolo | Una giornata vera | Cosa cambia |
|---|---|---|
| Le commissioni ai portali | Ad agosto la struttura è piena, ma una parte di ogni soggiorno resta al portale. | Dal sito l'ospite arriva al calendario con prezzi e disponibilità, e prenota da voi. |
| Le stesse domande, cento volte | Orari del check-in, animali, colazione, parcheggio. Di giorno al telefono, di sera per email. | L'assistente risponde sul sito o su WhatsApp, in più lingue, e vi passa solo le richieste che servono a voi. |
| Gli extra venduti a voce | Cena, degustazione, e-bike: l'ospite li scopre all'arrivo, se qualcuno si ricorda di dirglielo. | Gli extra si scelgono insieme al soggiorno, con il pagamento pronto. |
| Le email prima dell'arrivo | Ogni settimana riscrivete a mano indicazioni stradali, orari e regole della casa. | Le email partono da sole, alla data giusta, con i dati della prenotazione. |
| Gli ospiti dall'estero | Chi cerca in inglese, francese o tedesco trova i portali prima di voi. | Pagine scritte in ogni lingua, con i dati che Google e le IA leggono. |

**4. Quali servizi li risolvono**

- H2: I servizi per le strutture ricettive.

| Servizio | Riga |
|---|---|
| Sviluppo siti web | Il sito che porta l'ospite fino al calendario delle prenotazioni. |
| Chatbot e integrazioni AI | L'assistente che risponde agli ospiti e i dati che passano da soli. |
| SEO, GEO e AEO | Farsi trovare da chi cerca in italiano e nelle altre lingue. |
| Gestionali e software | Lo strumento per quello che oggi tenete su fogli e quaderni. |
| Agria Care | Sito e assistente restano accesi, sicuri e aggiornati. |

Link alla soluzione: "Aumentare le prenotazioni dirette →"

**5. Il progetto**

Scheda grande di La Mora (come in home, punto 4.4).

**6. Domande frequenti**

- H2: Domande frequenti delle strutture ricettive.

1. **Si può collegare al channel manager che usiamo?**
   Sì, nella maggior parte dei casi. Lavoriamo sopra il gestionale e il channel manager che usate già. Prima di proporvi il progetto verifichiamo cosa il vostro sistema permette di collegare, e lo scriviamo nella proposta.
2. **Dobbiamo lasciare i portali?**
   No. I portali restano un canale. Il sito serve a far prenotare da voi chi vi ha già trovato e chi torna.
3. **In quali lingue può rispondere l'assistente?**
   Nelle lingue dei vostri ospiti. Le decidiamo insieme durante l'analisi. Quando una domanda richiede una persona, l'assistente la passa a voi.
4. **Chi scrive i testi e le traduzioni?**
   Li scriviamo noi, partendo da quello che ci raccontate. Voi li leggete e li approvate. **[CG]**
5. **Chi gestisce il sito dopo la consegna?**
   Voi, con la formazione che facciamo in videocall alla consegna. **[CG]** Se preferite, lo seguiamo noi con Agria Care.
6. **Quanto tempo serve per avere il sito nuovo?**
   Dipende dal numero di pagine, dalle lingue e dai collegamenti. I tempi li scriviamo nella proposta, dopo l'analisi. **[CG]**

**7. Approfondimenti**

- Sito web per agriturismo: cosa serve per ricevere prenotazioni dirette
- Agriturismi: come il booking online aumenta le prenotazioni e riduce il lavoro amministrativo
- Gestionale per agriturismo: quale serve davvero e quando non serve

**8. CTA a due schede** (`settore-strutture-ricettive-finale`)

---

### 5.2 Settore vitivinicolo (`/settori/cantine`)

**Meta title**: Siti, e-commerce e software per cantine | Agria System

**Meta description**: E-commerce del vino in Italia e all'estero, degustazioni prenotabili con pagamento, listino riservato per ristoranti ed enoteche, gestionali per le cantine.

**1. Hero**

- Briciole di pane: Home › Settori › Settore vitivinicolo
- Etichetta: NEL SETTORE VITIVINICOLO
- H1: Vendete il vostro vino direttamente, online e ai ristoranti.
- Sottotitolo: E-commerce, degustazioni prenotabili con pagamento e un listino riservato per ristoranti ed enoteche, collegati tra loro.
- Bottoni: "Parliamo del vostro progetto →" (`settore-cantine-hero`) · "Scriveteci su WhatsApp"

**2. Risposta diretta**

- H2: Come può una cantina vendere di più senza intermediari?
- Risposta (55 parole): Con un e-commerce a nome suo, che vende in Italia e all'estero e fa tornare i clienti con wine club e abbonamenti. Con le degustazioni prenotabili e pagate online. Con un listino riservato dove ristoranti ed enoteche ordinano da soli. Agria System costruisce questi strumenti e li collega a quello che la cantina usa già.

**3. I problemi di tutti i giorni**

- H2: Le giornate che conosciamo. **E come cambiano.**

| Titolo | Una giornata vera | Cosa cambia |
|---|---|---|
| La vendita diretta | Il visitatore compra sei bottiglie in cantina, poi a casa non sa come riordinare. | Un negozio online a nome vostro, con wine club e abbonamenti per chi vuole ricevere il vino durante l'anno. |
| Le spedizioni all'estero | Un cliente dalla Germania chiede di ordinare e la risposta richiede tre email. | Mercati, valute e spedizioni configurati nel negozio. Accise e dogane restano al vostro commercialista. |
| Le degustazioni | Le prenotazioni arrivano per telefono, WhatsApp ed email, e il sabato qualcuno non si presenta. | Le visite si prenotano dal sito, con orari liberi e caparra. |
| Gli ordini di ristoranti ed enoteche | L'ordine arriva con un messaggio vocale e va ricopiato nel listino giusto. | Un listino riservato: il ristorante entra, vede i suoi prezzi e ordina. |
| Ordini e conferimenti su Excel | Lo stesso dato vive in tre fogli, e ognuno ha la sua versione. | Un solo strumento per ordini, conferimenti e visite. Il registro SIAN resta sul gestionale che usate già. |

**4. Quali servizi li risolvono**

- H2: I servizi per il settore vitivinicolo.

| Servizio | Riga |
|---|---|
| Sviluppo e-commerce | Il negozio del vino, in Italia e all'estero, su Shopify e a nome vostro. |
| Sviluppo siti web | Il sito che racconta la cantina e fa prenotare le visite. |
| Gestionali e software | Ordini, conferimenti e degustazioni in un unico strumento. |
| Chatbot e integrazioni AI | Risposte a clienti e visitatori, ordini che entrano da soli. |
| SEO, GEO e AEO | Farsi trovare da chi cerca il vostro vino e il vostro territorio. |

Link alla soluzione: "Vendere vino e olio online e ai ristoranti →"

**5. Il progetto**

Nessun progetto del settore: la sezione non compare.

**6. Domande frequenti**

- H2: Domande frequenti delle cantine.

1. **Su quale piattaforma costruite l'e-commerce?**
   Su Shopify. Il negozio è intestato alla cantina: prodotti, clienti e ordini sono vostri. **[CG]**
2. **Possiamo vendere all'estero?**
   Sì. Configuriamo noi mercati, valute e spedizioni. Accise e dogane restano al vostro commercialista, che conosce la vostra posizione.
3. **Il registro SIAN e le fatture elettroniche?**
   Restano sul gestionale fiscale che usate già. Il nostro software può preparare i dati di un ordine, il documento fiscale lo emette il vostro gestionale.
4. **I ristoranti possono ordinare con i loro prezzi?**
   Sì. Il listino riservato mostra a ogni cliente i suoi prezzi e le sue condizioni, e l'ordine vi arriva già completo.
5. **Le degustazioni si possono pagare online?**
   Sì. Il visitatore sceglie giorno e orario tra quelli liberi e versa la caparra o l'intero importo.
6. **Abbiamo già un sito: bisogna rifarlo?**
   Dipende dal sito. Partiamo da un'analisi: se conviene migliorarlo, lavoriamo su quello; se conviene rifarlo, vi spieghiamo perché.

**7. Approfondimenti**

- Siti web per cantine: come trasformare i visitatori in clienti
- E-commerce di vino: come calcolare i margini reali e smettere di dipendere dai grossisti
- Degustazioni in cantina: come trasformare le visite in vendite dirette

**8. CTA a due schede** (`settore-cantine-finale`)

---

### 5.3 Frantoi e aziende olivicole (`/settori/frantoi`)

**Meta title**: E-commerce e software per frantoi e aziende olivicole | Agria System

**Meta description**: E-commerce per vendere l'olio nuovo, ordini di negozi e ristoranti, spedizioni all'estero e gestionali per i conferimenti dei frantoi e delle aziende olivicole.

**1. Hero**

- Briciole di pane: Home › Settori › Frantoi e aziende olivicole
- Etichetta: PER I FRANTOI E LE AZIENDE OLIVICOLE
- H1: Vendete l'olio nuovo online, e tenete in ordine ordini e conferimenti.
- Sottotitolo: Un negozio a nome vostro per privati, negozi e ristoranti, e uno strumento unico per il lavoro della campagna.
- Bottoni: "Parliamo del vostro progetto →" (`settore-frantoi-hero`) · "Scriveteci su WhatsApp"

**2. Risposta diretta**

- H2: Come può un frantoio vendere l'olio online e gestire meglio la campagna?
- Risposta (54 parole): Con un e-commerce pronto prima della campagna, che raccoglie gli ordini dell'olio nuovo da privati, negozi e ristoranti e spedisce anche all'estero. E con un gestionale per le prenotazioni e i conferimenti di chi porta le olive. Agria System costruisce entrambi. Fatture e registro SIAN restano sul gestionale fiscale che il frantoio usa già.

**3. I problemi di tutti i giorni**

- H2: Le giornate che conosciamo. **E come cambiano.**

| Titolo | Una giornata vera | Cosa cambia |
|---|---|---|
| L'olio nuovo, nei mesi della campagna | A novembre le richieste arrivano tutte insieme, mentre siete al frantoio. | Il negozio online raccoglie gli ordini da solo, con pagamento e spedizione già calcolati. |
| Gli ordini di negozi e ristoranti | Ogni cliente ha i suoi prezzi, e li ricordate a memoria. | Un listino riservato: ogni cliente vede i suoi prezzi e ordina da solo. |
| Le spedizioni all'estero | Il cliente che ha assaggiato l'olio in vacanza vuole riceverlo a casa. | Mercati, valute e spedizioni configurati nel negozio. |
| Chi porta le olive | Prenotazioni della molitura e conferimenti segnati su un quaderno. | Un registro unico: chi conferisce, quando, quanto, con il documento pronto da stampare. |
| I clienti di una volta l'anno | Chi ha comprato l'anno scorso non sa che l'olio nuovo è arrivato. | Un'email parte ai clienti quando aprite la vendita. |

**4. Quali servizi li risolvono**

- H2: I servizi per i frantoi e le aziende olivicole.

| Servizio | Riga |
|---|---|
| Sviluppo e-commerce | Il negozio dell'olio, su Shopify e a nome vostro. |
| Gestionali e software | Conferimenti, prenotazioni e ordini in un unico strumento. |
| Sviluppo siti web | Il sito che racconta il frantoio e i suoi oli. |
| Chatbot e integrazioni AI | Gli ordini entrano da soli, i clienti ricevono risposta subito. |
| SEO, GEO e AEO | Farsi trovare da chi cerca olio extravergine del vostro territorio. |

Link alla soluzione: "Vendere vino e olio online e ai ristoranti →" · "Passare da Excel a un gestionale →"

**5. Il progetto**

Nessun progetto del settore: la sezione non compare.

**6. Domande frequenti**

- H2: Domande frequenti dei frantoi.

1. **Quando conviene partire per essere pronti alla campagna?**
   Prima possibile. Analisi, testi e prove richiedono tempo, e il negozio deve essere online quando aprite la vendita dell'olio nuovo. I tempi precisi li scriviamo nella proposta. **[CG]**
2. **Il registro SIAN e le fatture?**
   Restano sul gestionale fiscale che usate già. Il nostro software tiene prenotazioni, conferimenti e ordini, e prepara i dati da passare al gestionale.
3. **Possiamo avere prezzi diversi per privati, negozi e ristoranti?**
   Sì. I privati comprano dal negozio. Negozi e ristoranti entrano nel listino riservato e vedono i loro prezzi.
4. **Spedite anche all'estero?**
   Le spedizioni le fate voi con il vostro corriere. Noi configuriamo nel negozio mercati, valute e tariffe. Accise e dogane restano al vostro commercialista.
5. **Abbiamo pochi prodotti: serve davvero un e-commerce?**
   Con pochi prodotti il negozio è più semplice da costruire e da gestire. Durante l'analisi valutiamo insieme il livello giusto.

**7. Approfondimenti**

- Vendere olio online: come costruire l'e-commerce di un frantoio
- SEO locale: come farsi trovare su Google Maps per cantine, frantoi e agriturismi

**8. CTA a due schede** (`settore-frantoi-finale`)

---

### 5.4 Ristorazione (`/settori/ristorazione`)

**Meta title**: Siti e menù digitali per ristoranti | Agria System

**Meta description**: Sito veloce dal telefono, menù digitale dal QR in più lingue, allergeni aggiornati dal titolare, recensioni Google sul sito e schede allineate per i ristoranti.

**1. Hero**

- Briciole di pane: Home › Settori › Ristorazione
- Etichetta: PER LA RISTORAZIONE
- H1: Sito e menù digitale che aggiornate voi, dal telefono.
- Sottotitolo: Menù dal QR in più lingue, allergeni sempre a posto, recensioni Google sul sito. Tutto in un'unica piattaforma.
- Bottoni: "Parliamo del vostro progetto →" (`settore-ristorazione-hero`) · "Scriveteci su WhatsApp"

**2. Risposta diretta**

- H2: Cosa serve oggi al sito di un ristorante?
- Risposta (52 parole): Deve aprirsi in fretta dal telefono, mostrare il menù aggiornato e far prenotare in un tocco. Il menù dal QR deve essere lo stesso del sito, in più lingue e con gli allergeni. Agria System costruisce un'unica piattaforma per sito, menù e pannello del titolare, che cambia piatti e prezzi dal telefono.

**3. I problemi di tutti i giorni**

- H2: Le giornate che conosciamo. **E come cambiano.**

| Titolo | Una giornata vera | Cosa cambia |
|---|---|---|
| Il menù che cambia | Finisce un piatto a metà servizio, e sul menù stampato c'è ancora. | Lo segnate esaurito dal telefono: sito e menù al tavolo cambiano insieme. |
| Gli allergeni | Cambia una ricetta e la tabella degli allergeni resta quella di prima. | Gli allergeni si aggiornano dal pannello, anche su più piatti insieme. |
| I clienti stranieri | Al tavolo qualcuno traduce il menù a voce. | Il menù dal QR si legge in più lingue. |
| Le recensioni | Le recensioni buone restano su Google, e sul sito non si vedono. | Le recensioni Google compaiono sul sito e si aggiornano da sole. |
| Orari e schede | Su Google c'è un orario, su TripAdvisor un altro. | Le schede vengono allineate, e chi vi cerca trova le stesse informazioni. |

**4. Quali servizi li risolvono**

- H2: I servizi per la ristorazione.

| Servizio | Riga |
|---|---|
| Sviluppo siti web | Il sito veloce dal telefono, con menù e prenotazione in primo piano. |
| Gestionali e software | Il pannello da cui aggiornate menù, allergeni e piatti esauriti. |
| SEO, GEO e AEO | Farsi trovare per i vostri piatti e per richieste precise, come il senza glutine. |
| Chatbot e integrazioni AI | Risposte immediate a orari, tavolate e richieste particolari. |
| Agria Care | Sito e menù restano accesi, sicuri e aggiornati. |

**5. Il progetto**

Scheda grande del Ristorantino della Carne (come in home, punto 4.4).

**6. Domande frequenti**

- H2: Domande frequenti dei ristoranti.

1. **Chi aggiorna il menù?**
   Voi, dal telefono. Cambiate un prezzo, segnate un piatto esaurito o aggiungete una novità, e il menù sul sito e quello dal QR sono già aggiornati.
2. **In quante lingue può essere il menù?**
   In quelle dei vostri clienti. Le decidiamo insieme durante l'analisi.
3. **Possiamo vendere online?**
   Per un ristorante che non vende online costruiamo una piattaforma fatta per sito e menù. Se volete vendere prodotti, costruiamo il negozio su Shopify.
4. **Le recensioni sul sito sono vere?**
   Sì. Arrivano da Google, si aggiornano da sole e vengono mostrate secondo le regole di Google.
5. **Il sistema di prenotazione dei tavoli resta il nostro?**
   Sì. Lavoriamo sopra il sistema che usate già, e mettiamo la prenotazione in primo piano sul sito.

**7. Approfondimenti**

- SEO locale: come farsi trovare su Google Maps per cantine, frantoi e agriturismi

**8. CTA a due schede** (`settore-ristorazione-finale`)

---

## 6. Servizi e Agria Care

### 6.0 Blocchi comuni a tutte le pagine servizio

**"Per chi è"** — titolo fisso: "Per chi è". Le quattro righe cambiano per servizio.

**"Come lavoriamo"** — uguale in tutte le pagine servizio:

- H2: Come lavoriamo. **Prima capiamo, poi proponiamo.** (seconda frase in grigio)

| Passo | Titolo | Riga |
|---|---|---|
| 1 | Analisi | Guardiamo come lavorate oggi: strumenti, passaggi fatti a mano, dove si perdono tempo e clienti. |
| 2 | Proposta scritta | Ricevete perimetro, tempi e condizioni, nero su bianco. **[CG]** |
| 3 | Sviluppo | Costruiamo internamente e vi mostriamo il lavoro mentre avanza. |
| 4 | Revisioni | Tre giri di revisione sono inclusi. **[CG]** |
| 5 | Consegna | Formazione in videocall, poi codice e dati passano a voi al saldo. **[CG]** |

**"In ogni progetto"** — striscia di fatti, uguale in tutte le pagine servizio:

- Tre giri di revisione inclusi. **[CG]**
- 60 giorni di garanzia sui difetti dalla consegna. **[CG]**
- Codice e dati passano alla vostra azienda al saldo. **[CG]**
- Dominio e servizi a canone sempre intestati alla vostra azienda. **[CG]**
- Testi scritti da noi. **[CG]**
- Formazione in videocall alla consegna. **[CG]**

### 6.1 Indice servizi e soluzioni (`/servizi`)

**Meta title**: Servizi: siti, e-commerce, chatbot AI e gestionali | Agria System

**Meta description**: Sviluppo siti web, e-commerce, chatbot e integrazioni AI, gestionali e software, SEO, GEO e AEO, assistenza. Per strutture ricettive, cantine, frantoi e ristoranti.

- Briciole di pane: Home › Servizi
- H1: Servizi e soluzioni. **Dal sito al gestionale, collegati.** (seconda frase in grigio)
- Sottotitolo: Sei servizi che funzionano da soli e insieme. Partite da quello che vi serve oggi.
- Bottoni: "Parliamo del vostro progetto →" (`servizi-hero`) · "Scriveteci su WhatsApp"

**Sezione "Servizi"** — sei tessere, come nella home (punto 4.5).

**Sezione "Soluzioni"** (ancora `#soluzioni`)

- H2: Partite dall'obiettivo. **Ai servizi pensiamo noi.** (seconda frase in grigio)
- Cinque tessere, con i titoli e le righe del megamenu (punto 3.3).

**Sezione "In ogni progetto"** — la striscia del punto 6.0.

**Domande frequenti**

1. **Da dove conviene partire?**
   Dall'analisi. Guardiamo come lavorate oggi e vi diciamo quale pezzo porta più risultato per primo.
2. **Dobbiamo cambiare gestionale?**
   No. Lavoriamo sopra il gestionale e il channel manager che usate già.
3. **Di chi sono codice e dati?**
   Vostri. Passano alla vostra azienda al saldo, e dominio e servizi a canone sono sempre intestati a voi. **[CG]**
4. **Lavorate anche su siti fatti da altri?**
   Sì, dopo un'analisi iniziale. Se il sito si può migliorare con profitto, lavoriamo su quello.

CTA a due schede (`servizi-finale`).

---

### 6.2 Sviluppo siti web (`/servizi/sviluppo-siti-web`)

**Meta title**: Sviluppo siti web per agriturismi, cantine e ristoranti | Agria System

**Meta description**: Landing page, restyling e siti professionali con testi scritti da noi, collegamento al sistema di prenotazione, SEO e GEO di base. Codice e dati a nome vostro.

**1–2. Hero**

- Briciole di pane: Home › Servizi › Sviluppo siti web
- Etichetta: DIGITAL PRESENCE
- H1: Un sito che porta richieste e prenotazioni dirette.
- Sottotitolo: Lo scriviamo, lo disegniamo e lo sviluppiamo noi, e lo colleghiamo al sistema di prenotazione che usate già.
- Bottoni: "Parliamo del vostro progetto →" (`servizio-siti-hero`) · "Scriveteci su WhatsApp"

**3. Cos'è**

- H2: Cos'è lo sviluppo siti web di Agria System?
- Risposta (56 parole): È la progettazione e lo sviluppo di siti per strutture ricettive, cantine, frantoi e ristoranti: una landing page, il restyling di un sito esistente o un sito professionale in due lingue. I testi li scriviamo noi. Ogni sito ha sitemap, dati strutturati, redirect dal vecchio sito e prestazioni curate da telefono. Codice e dati passano all'azienda. **[CG]**

**4. Per chi è**

| Settore | Riga |
|---|---|
| Per le strutture ricettive | Il sito porta l'ospite fino al calendario con prezzi e disponibilità. |
| Nel settore vitivinicolo | Racconta la cantina, presenta i vini e fa prenotare le visite. |
| Per i frantoi e le aziende olivicole | Presenta gli oli e raccoglie le richieste di privati, negozi e ristoranti. |
| Per la ristorazione | Si apre in fretta dal telefono, con menù e prenotazione in primo piano. |

**5. I livelli**

- H2: Tre situazioni, tre modi di partire.

| Etichetta | Titolo | Cosa comprende |
|---|---|---|
| LANDING PAGE | Per lanciare un vino, un olio, un evento o un'offerta di stagione | Una pagina, testi nostri, modulo di richiesta o prenotazione, SEO e GEO di base. |
| RESTYLING COMPLETO | Per chi ha già un sito e vuole rimetterlo a nuovo | Nuova grafica, contenuti riorganizzati, reindirizzamenti per conservare il posizionamento, SEO e GEO di base. |
| SITO PROFESSIONALE | Per raccontare l'azienda e ricevere prenotazioni dirette | Contenuti e storytelling nuovi, due lingue, catalogo di vini, oli, prodotti o camere, collegamento al vostro sistema di prenotazione, SEO e GEO di base. |

Riga sotto i livelli: "In tutti: sitemap, dati strutturati, redirect dal vecchio sito, prestazioni da telefono."

**6. Cosa si può aggiungere**

- Altre lingue
- Altre pagine
- Schede di catalogo
- SEO e GEO avanzati
- Una landing page, per chi ha già un sito fatto da noi

**7. Come lavoriamo** — blocco comune (6.0).

**8. Agria Care per i siti**

- Etichetta: AGRIA CARE · FACOLTATIVO
- Testo: Hosting, controllo della disponibilità, aggiornamenti di sicurezza e correzione dei difetti. Con il livello Plus, anche le modifiche a pagine e contenuti. **[CG]**
- Link: "Scopri Agria Care →"

**9. Il progetto**

Scheda di La Mora.

**10. Domande frequenti**

1. **Quanto tempo serve per un sito nuovo?**
   Dipende dal livello, dalle lingue e dai collegamenti. I tempi li scriviamo nella proposta, dopo l'analisi, e diventano un impegno. **[CG]**
2. **Chi scrive i testi?**
   Noi, partendo da quello che ci raccontate. Voi li leggete e li approvate. **[CG]**
3. **Cosa succede al posizionamento del sito vecchio?**
   Lo conserviamo con i reindirizzamenti: ogni vecchio indirizzo porta alla pagina nuova corrispondente.
4. **Si può collegare al sistema di prenotazione che usiamo?**
   Sì, nella maggior parte dei casi. Lo verifichiamo durante l'analisi e lo scriviamo nella proposta.
5. **Chi gestisce il sito dopo la consegna?**
   Voi, dopo la formazione in videocall. **[CG]** Se preferite che lo seguiamo noi, c'è Agria Care.
6. **Di chi sono il sito e il dominio?**
   Vostri. Il dominio è sempre intestato alla vostra azienda, e codice e dati passano a voi al saldo. **[CG]**

**11. CTA a due schede** (`servizio-siti-finale`)

---

### 6.3 Sviluppo e-commerce (`/servizi/sviluppo-ecommerce`)

**Meta title**: Sviluppo e-commerce su Shopify per vino e olio | Agria System

**Meta description**: E-commerce su Shopify per cantine, frantoi e aziende agricole: negozio a nome vostro, testi scritti da noi, spedizioni in Italia e all'estero, wine club e abbonamenti.

**1–2. Hero**

- Briciole di pane: Home › Servizi › Sviluppo e-commerce
- Etichetta: DIGITAL COMMERCE
- H1: Vendete online, in Italia e all'estero.
- Sottotitolo: Costruiamo il vostro negozio su Shopify, a nome vostro: prodotti, pagamenti, spedizioni e tutto quello che fa tornare i clienti.
- Bottoni: "Parliamo del vostro progetto →" (`servizio-ecommerce-hero`) · "Scriveteci su WhatsApp"

**3. Cos'è**

- H2: Cos'è lo sviluppo e-commerce di Agria System?
- Risposta (53 parole): È la costruzione di negozi online su Shopify per cantine, frantoi e aziende che vendono i propri prodotti. Il negozio è intestato all'azienda. Noi scriviamo i testi dei prodotti e configuriamo pagamenti, spedizioni e mercati. Tre livelli: per iniziare in Italia, per far tornare i clienti, per vendere all'estero e su più canali. **[CG]**

**4. Per chi è**

| Settore | Riga |
|---|---|
| Nel settore vitivinicolo | Vendita diretta del vino, wine club, abbonamenti e verifica della maggiore età. |
| Per i frantoi e le aziende olivicole | L'olio nuovo in vendita nei mesi della campagna, con box e formati diversi. |
| Per le strutture ricettive | I prodotti dell'azienda in vendita online. Le camere si prenotano dal vostro sistema di prenotazione, che colleghiamo. |
| Per la ristorazione | Per chi vuole vendere i propri prodotti anche fuori dalla sala. |

**5. I livelli**

- H2: Tre situazioni, tutte su Shopify, con il negozio a nome vostro.

| Etichetta | Titolo | Cosa comprende |
|---|---|---|
| SHOP BASIC | Per chi inizia a vendere online in Italia | Vetrina, prodotti con testi scritti da noi, pagamenti, spedizioni in Italia, verifica della maggiore età. |
| SHOP ESSENTIAL | Per chi vende già e vuole far tornare i clienti | Due lingue, varianti e box regalo, recupero dei carrelli abbandonati, newsletter, recensioni, coupon. |
| SHOP COMPLETE | Per chi vende all'estero e su più canali | Mercati e valute UE, spedizioni all'estero, wine club e abbonamenti, Google Shopping e misura delle conversioni. |

**6. Cosa si può aggiungere**

- Altri prodotti
- Altre lingue
- Altre pagine
- Esperienze prenotabili: degustazioni, visite, corsi
- Listino riservato per ristoranti, enoteche e negozi
- Migrazione da un altro negozio
- SEO e GEO avanzati

Riquadro "Chi fa cosa":

- Mercati, valute e spedizioni li configuriamo noi.
- Accise e dogane restano al vostro commercialista.
- Le camere si prenotano dal vostro sistema di prenotazione, che colleghiamo al sito.

**7. Come lavoriamo** — blocco comune (6.0).

**8. Agria Care per gli e-commerce**

- Etichetta: AGRIA CARE · FACOLTATIVO
- Testo: Controllo del negozio, correzione dei difetti ed esportazione mensile di prodotti, clienti e ordini. Con il livello Plus, la gestione e il miglioramento del negozio. **[CG]**
- Link: "Scopri Agria Care →"

**9. Il progetto**

Nessun progetto e-commerce pubblicato: la sezione non compare.

**10. Domande frequenti**

1. **Perché Shopify?**
   Perché regge pagamenti, spedizioni, mercati esteri e abbonamenti senza che dobbiate occuparvi dei server. Il negozio è intestato a voi.
2. **Di chi sono il negozio e i clienti?**
   Vostri. Prodotti, clienti e ordini stanno nel vostro account. **[CG]**
3. **Possiamo vendere vino all'estero?**
   Sì. Configuriamo noi mercati, valute e spedizioni. Accise e dogane restano al vostro commercialista.
4. **Abbiamo già un negozio su un'altra piattaforma.**
   Possiamo migrarlo, con i reindirizzamenti per conservare il posizionamento. Cosa si trasferisce lo scriviamo nella proposta.
5. **Ristoranti e negozi possono ordinare con i loro prezzi?**
   Sì, con il listino riservato, che si aggiunge al negozio.
6. **Chi scrive le schede dei prodotti?**
   Noi, partendo dalle vostre schede tecniche e da quello che ci raccontate. **[CG]**

**11. CTA a due schede** (`servizio-ecommerce-finale`)

---

### 6.4 Chatbot e integrazioni AI (`/servizi/chatbot-e-integrazioni-ai`)

**Meta title**: Chatbot e assistenti AI per hotel, agriturismi e cantine | Agria System

**Meta description**: Chatbot e assistenti AI che rispondono ai clienti su sito e WhatsApp, automazioni e integrazioni tra sito, gestionale, pagamenti ed email. Voi confermate con un clic.

**1–2. Hero**

- Briciole di pane: Home › Servizi › Chatbot e integrazioni AI
- Etichetta: DIGITAL AUTOMATION
- H1: Risposte ai clienti a ogni ora. Dati che passano da soli.
- Sottotitolo: Un assistente AI che conosce la vostra azienda e automazioni che collegano sito, gestionale, pagamenti ed email. L'assistente prepara tutto, voi confermate con un clic.
- Bottoni: "Parliamo del vostro progetto →" (`servizio-ai-hero`) · "Scriveteci su WhatsApp"

**3. Cos'è**

- H2: Cos'è un chatbot AI per una struttura ricettiva, una cantina o un ristorante?
- Risposta (57 parole): È un assistente che risponde ai clienti sul sito o su WhatsApp, a ogni ora e in più lingue, usando le informazioni della vostra azienda. Quando serve, passa la conversazione a una persona. Agria System lo costruisce, lo prova su 30 domande vere dei vostri clienti prima della consegna e lo collega agli strumenti che usate già. **[CG]**

**4. Per chi è**

| Settore | Riga |
|---|---|
| Per le strutture ricettive | Risponde a orari, animali, colazione e parcheggio, e prepara le richieste di soggiorno. |
| Nel settore vitivinicolo | Risponde su vini, visite e spedizioni, e prepara le prenotazioni delle degustazioni. |
| Per i frantoi e le aziende olivicole | Risponde su formati, prezzi e spedizioni, e raccoglie gli ordini. |
| Per la ristorazione | Risponde su orari, allergeni e tavolate. |

**5. I livelli**

- H2: Tre situazioni, dalla regola fissa all'agente.

| Etichetta | Titolo | Cosa comprende |
|---|---|---|
| AUTOMATION BASIC | Per togliere di mezzo i passaggi ripetitivi | Arriva una prenotazione, il contatto entra nel CRM, parte l'email. Regole fisse, registro delle operazioni. |
| AI ESSENTIAL | Per rispondere subito a chi vi scrive | Un assistente AI che conosce la vostra azienda e risponde sul sito o su WhatsApp, passa a una persona quando serve, ha un tetto di spesa. Prima della consegna lo proviamo su 30 domande vere dei vostri clienti. **[CG]** |
| AI COMPLETE | Per far eseguire i passaggi, oltre a rispondere | Agenti che controllano il calendario, aggiornano il CRM e preparano il preventivo, solo con azioni autorizzate, mentre voi confermate. |

**6. Cosa si può aggiungere**

- Altri workflow
- Altri sistemi collegati
- Altri canali: WhatsApp, Instagram, email
- Altre lingue
- Una base di conoscenza più ampia
- La verifica preliminare che i vostri sistemi si possano collegare

Riquadro "Consumi a nome vostro": I consumi dell'AI e di WhatsApp sono intestati alla vostra azienda, senza ricarichi. Un tetto di spesa vi avvisa prima di superare la soglia che scegliete. **[CG]**

**7. Come lavoriamo** — blocco comune (6.0).

**8. Agria Care per automazioni e AI**

- Etichetta: AGRIA CARE · OBBLIGATORIO DOVE C'È UN ASSISTENTE O UN AGENTE
- Testo: I primi tre mesi sono compresi nel progetto. Controlliamo i workflow, aggiorniamo i collegamenti quando cambiano i sistemi esterni, aggiorniamo il modello quando viene ritirato e ogni mese controlliamo un campione di risposte vere. **[CG]**
- Link: "Scopri Agria Care →"

**9. Il progetto**

Scheda di La Mora, con la riga: "Il concierge AI del sito risponde agli ospiti. Provatelo →" (`https://www.lamoraassisi.com/`, nuova scheda).

**10. Domande frequenti**

1. **L'assistente risponde da solo o decide una persona?**
   Risponde da solo alle domande. Per prenotazioni, ordini e preventivi prepara tutto e voi confermate con un clic.
2. **Cosa succede se non sa rispondere?**
   Lo dice e passa la conversazione a una persona, con il riassunto di quello che è stato chiesto.
3. **Quanto costano i consumi dell'AI?**
   I consumi sono intestati a voi, senza ricarichi, con un tetto di spesa che scegliete. **[CG]**
4. **Si può collegare al gestionale che usiamo?**
   Lavoriamo sopra il gestionale e il channel manager che usate già. Con la verifica preliminare controlliamo cosa si può collegare prima di partire.
5. **Su quali canali risponde?**
   Sul sito e su WhatsApp. Si possono aggiungere Instagram e l'email.
6. **Perché Agria Care è obbligatorio?**
   Perché un assistente va controllato nel tempo: i sistemi esterni cambiano, i modelli vengono ritirati, le risposte vanno verificate. I primi tre mesi sono compresi nel progetto. **[CG]**

**11. CTA a due schede** (`servizio-ai-finale`)

---

### 6.5 Gestionali e software (`/servizi/gestionali-e-software`)

**Meta title**: Gestionali e software per cantine, frantoi e agriturismi | Agria System

**Meta description**: Gestionali e software per il lavoro che oggi fate su Excel: conferimenti, degustazioni, listini riservati, CRM. Il gestionale fiscale resta quello che usate già.

**1–2. Hero**

- Briciole di pane: Home › Servizi › Gestionali e software
- Etichetta: DIGITAL SOFTWARE
- H1: Il lavoro che oggi fate su Excel, in un unico strumento.
- Sottotitolo: Il gestionale fiscale resta quello che usate. Noi costruiamo lo strumento per il lavoro che oggi fate su Excel o su un quaderno.
- Bottoni: "Parliamo del vostro progetto →" (`servizio-software-hero`) · "Scriveteci su WhatsApp"

**3. Cos'è**

- H2: Cosa sono i gestionali e i software di Agria System?
- Risposta (53 parole): Sono strumenti costruiti sui processi della vostra azienda: il registro dei conferimenti, le degustazioni con gruppi e caparre, il listino riservato per i ristoranti. Hanno elenchi, schede, documenti PDF, export Excel, utenti e permessi. Si parte sempre da un'analisi dei processi. Fatture elettroniche e registro SIAN restano sul gestionale fiscale che usate già.

**4. Per chi è**

| Settore | Riga |
|---|---|
| Nel settore vitivinicolo | Ordini, conferimenti e degustazioni con gruppi e caparre. |
| Per i frantoi e le aziende olivicole | Prenotazioni della molitura, conferimenti e ordini di negozi e ristoranti. |
| Per le strutture ricettive | Extra, esperienze e fornitori, accanto al channel manager che usate già. |
| Per la ristorazione | Il pannello da cui aggiornate menù, allergeni e piatti esauriti. |

**5. I livelli**

- H2: Cinque situazioni. **Si parte sempre dall'analisi.** (seconda frase in grigio)

| Etichetta | Titolo | Cosa comprende |
|---|---|---|
| ANALISI DEI PROCESSI | Per capire cosa conviene costruire | La mappa del lavoro di oggi e il perimetro scritto. Si parte sempre da qui. |
| SOFTWARE ESSENTIAL | Per un processo che oggi fate a mano | Registro dei conferimenti, degustazioni con gruppi e caparre, listino riservato. Elenco e scheda, documenti PDF, export Excel, utenti e permessi. |
| SOFTWARE COMPLETE | Per due o tre processi che devono parlarsi | Ruoli e permessi, report, un collegamento con un sistema che usate già. |
| SOFTWARE CUSTOM | Per più reparti sullo stesso sistema | Perimetro definito nella proposta, dopo l'analisi. |
| CONFIGURAZIONE CRM | Per chi chiede un CRM | Configuriamo un CRM pronto, con pipeline, viste, importazione dei contatti e due automazioni. |

**6. Cosa si può aggiungere**

- Altri processi
- Altri ruoli e permessi
- Altri report
- Altri collegamenti con i sistemi che usate già

Riquadro "Cosa resta dov'è": Fatture elettroniche verso lo SDI e registro SIAN restano sul gestionale fiscale che usate già. Il nostro software prepara i dati di un ordine; il documento fiscale lo emette il vostro gestionale.

**7. Come lavoriamo** — blocco comune (6.0).

**8. Agria Care per gestionali e software**

- Etichetta: AGRIA CARE · OBBLIGATORIO DALLA PUBBLICAZIONE
- Testo: I primi tre mesi sono compresi nel progetto. Hosting, backup con prova di ripristino ogni tre mesi e aggiornamenti di sicurezza. Dal livello Base, ore per richieste e modifiche. **[CG]**
- Link: "Scopri Agria Care →"

**9. Il progetto**

Scheda del Ristorantino della Carne, con la riga: "Il pannello da cui il titolare aggiorna menù e allergeni dal telefono."

**10. Domande frequenti**

1. **Dobbiamo cambiare gestionale fiscale?**
   No. Fatture elettroniche e registro SIAN restano dove sono. Noi costruiamo lo strumento per il lavoro che oggi fate su Excel o su carta.
2. **Quanto tempo serve per avere il software?**
   Dipende da quanti processi copre. L'analisi dei processi serve a scriverlo: perimetro e tempi sono nella proposta. **[CG]**
3. **Possiamo esportare i nostri dati?**
   Sì. Ogni elenco si esporta in Excel, e i dati sono vostri. **[CG]**
4. **Chi può entrare e cosa può vedere?**
   Ogni persona ha il suo accesso, con i permessi che decidete voi.
5. **Si collega a quello che usiamo già?**
   Dal livello Complete è compreso un collegamento con un sistema che usate già. Altri collegamenti si aggiungono.
6. **Perché Agria Care è obbligatorio?**
   Perché un software in uso ha bisogno di hosting, backup provati e aggiornamenti di sicurezza. I primi tre mesi sono compresi nel progetto. **[CG]**

**11. CTA a due schede** (`servizio-software-finale`)

---

### 6.6 SEO, GEO e AEO (`/servizi/seo-geo-aeo`)

**Meta title**: SEO, GEO e AEO: farsi trovare su Google e ChatGPT | Agria System

**Meta description**: SEO tecnica, contenuti che rispondono alle domande dei clienti, dati per le IA e schede allineate. Per farsi trovare su Google, ChatGPT, Gemini e Perplexity.

**1–2. Hero**

- Briciole di pane: Home › Servizi › SEO, GEO e AEO
- Etichetta: DIGITAL VISIBILITY
- H1: Fatevi trovare su Google e su ChatGPT.
- Sottotitolo: Lavoriamo su tutto quello che decide se Google e le IA vi trovano e vi citano. I risultati li misuriamo con voi, mese per mese.
- Bottoni: "Parliamo del vostro progetto →" (`servizio-seo-hero`) · "Scriveteci su WhatsApp"

**3. Cos'è**

- H2: Cosa sono SEO, GEO e AEO?
- Risposta (59 parole): La SEO fa trovare il vostro sito su Google. La GEO e la AEO lo rendono chiaro alle IA, come ChatGPT, Gemini, Perplexity e le risposte AI di Google, che così possono capirvi e citarvi. Agria System lavora su velocità, indicizzazione, dati strutturati, contenuti in forma di domanda e risposta e schede allineate, e misura i risultati nel tempo.

**4. Per chi è**

| Settore | Riga |
|---|---|
| Per le strutture ricettive | Per chi cerca dove dormire nel vostro territorio, in italiano e nelle altre lingue. |
| Nel settore vitivinicolo | Per chi cerca il vostro vino, una degustazione o una cantina da visitare. |
| Per i frantoi e le aziende olivicole | Per chi cerca olio extravergine del vostro territorio. |
| Per la ristorazione | Per chi cerca un piatto o una richiesta precisa, come il senza glutine. |

**5. I livelli**

- H2: Si parte sempre da un'analisi.

| Etichetta | Titolo | Cosa comprende |
|---|---|---|
| ANALISI INIZIALE | Per capire da dove partire | Obbligatoria, anche per i siti fatti da altri. Guardiamo velocità, indicizzazione, contenuti, dati strutturati e schede, e vi diciamo cosa conviene fare. |
| `[DATO DA INSERIRE: nome del livello 1]` | `[DATO DA INSERIRE: situazione del livello 1]` | `[DATO DA INSERIRE: contenuto del livello 1]` |
| `[DATO DA INSERIRE: nome del livello 2]` | `[DATO DA INSERIRE: situazione del livello 2]` | `[DATO DA INSERIRE: contenuto del livello 2]` |
| `[DATO DA INSERIRE: nome del livello 3, se esiste]` | `[DATO DA INSERIRE: situazione del livello 3]` | `[DATO DA INSERIRE: contenuto del livello 3]` |

**Su cosa lavoriamo** (sezione fissa, indipendente dai livelli)

| Titolo | Riga |
|---|---|
| SEO tecnica | Velocità, indicizzazione, redirect, dati strutturati. |
| Contenuti che rispondono | Blocchi domanda-risposta, FAQ e articoli sul territorio, scritti sulle domande vere dei vostri clienti. |
| File e dati per le IA | `llms.txt` e schema.org completo, perché le IA leggano chi siete e cosa fate. |
| Schede allineate | Google, Apple, Bing e TripAdvisor con le stesse informazioni. |
| Misura nel tempo | Guardiamo insieme i dati, mese per mese. |

**6. Tre casi, tre risposte**

- **Il sito l'abbiamo fatto noi.** La SEO e GEO di base è già inclusa. Questo servizio è il livello successivo.
- **Il sito l'ha fatto qualcun altro.** Partiamo dall'analisi iniziale. Se il sito si può migliorare con profitto, lavoriamo su quello.
- **Il sito è troppo vecchio per essere migliorato con profitto.** Ve lo diciamo dopo l'analisi e vi proponiamo il restyling. Link: "Sviluppo siti web →"

**7. Come lavoriamo** — blocco comune (6.0).

**8. Agria Care e SEO**

- Etichetta: AGRIA CARE
- Testo: Il controllo continuo si fa con Agria Care: il sito resta veloce, indicizzato e aggiornato. **[CG]**
- Link: "Scopri Agria Care →"

**9. Il progetto: Agriturismo La Mora**

- Titolo: Contenuti fatti per Google e per le IA.
- Testo: Per La Mora abbiamo lavorato su dati strutturati, `llms.txt`, articoli sul territorio e recensioni Google e TripAdvisor mostrate sul sito, in quattro lingue.
- Striscia "In breve":
  - **4** lingue
  - **176** pagine indicizzate (Google Search Console, dicembre 2026)
  - **2.819** clic da Google dal lancio di fine settembre (Google Search Console, dati al 17/12/2026)
- Link: "Guardate il progetto →"

**10. Domande frequenti**

1. **Potete garantire la prima posizione su Google?**
   La posizione la decide Google, e cambia nel tempo. Noi lavoriamo su tutto quello che decide se Google e le IA vi trovano e vi citano, e misuriamo i risultati con voi, mese per mese.
2. **Che differenza c'è tra SEO, GEO e AEO?**
   La SEO riguarda i risultati di Google. La GEO e la AEO riguardano le risposte delle IA: perché vi citino, devono poter leggere con chiarezza chi siete, cosa fate e per chi.
3. **Lavorate anche su siti fatti da altri?**
   Sì, sempre dopo l'analisi iniziale.
4. **Il nostro sito l'avete fatto voi: ci serve questo servizio?**
   La SEO e GEO di base è già inclusa nei siti e nei negozi fatti da noi. Questo servizio è il livello successivo, per chi vuole più contenuti e più misura.
5. **Quanto tempo serve per vedere i risultati?**
   Dipende dal punto di partenza e dalla concorrenza nel vostro territorio. Per questo li misuriamo insieme, mese per mese.
6. **Cos'è il file `llms.txt`?**
   È un file di testo che spiega alle IA chi siete, cosa fate e dove trovare le pagine principali del vostro sito.

**11. CTA a due schede** (`servizio-seo-finale`)

---

### 6.7 Agria Care (`/servizi/agria-care`)

**Meta title**: Agria Care: assistenza e manutenzione di siti e software | Agria System

**Meta description**: Hosting, backup, aggiornamenti di sicurezza, correzione dei difetti e ore per le vostre richieste. Un piano di assistenza per siti, e-commerce, assistenti AI e software.

**1–2. Hero**

- Briciole di pane: Home › Servizi › Agria Care
- Etichetta: AGRIA CARE
- H1: Il vostro sistema resta acceso, sicuro e aggiornato.
- Sottotitolo: Quando serve una modifica, sapete chi chiamare.
- Bottoni: "Parliamo del vostro progetto →" (`servizio-care-hero`) · "Scriveteci su WhatsApp"

**3. Cos'è**

- H2: Cos'è Agria Care?
- Risposta (56 parole): È il piano di assistenza e manutenzione di Agria System per siti, e-commerce, automazioni, assistenti AI e software. Comprende hosting dove serve, controlli, aggiornamenti di sicurezza e correzione dei difetti. Nei livelli che le prevedono ci sono ore ogni mese per le vostre richieste. È facoltativo per siti ed e-commerce, obbligatorio per assistenti AI e software. **[CG]**

**4. Un piano per ogni servizio**

- H2: Un piano per ogni servizio.

| Piano | Livelli | Cosa comprende | Obbligo |
|---|---|---|---|
| Siti | BASE · PLUS | Hosting, controllo della disponibilità, aggiornamenti di sicurezza, correzione dei difetti senza consumare ore. Con il Plus, modifiche a pagine e contenuti. **[CG]** | Facoltativo |
| E-commerce | BASE · PLUS | Controllo del negozio, correzione dei difetti, esportazione mensile di prodotti, clienti e ordini. Con il Plus, gestione e miglioramento del negozio. **[CG]** | Facoltativo |
| Automazioni e AI | BASE · PLUS · ULTRA | Controllo dei workflow, aggiornamento dei collegamenti quando cambiano i sistemi esterni, tetto di spesa con avviso, aggiornamento del modello quando viene ritirato, controllo mensile di un campione di risposte vere. **[CG]** | Obbligatorio dove c'è un assistente o un agente. Primi tre mesi compresi nel progetto. **[CG]** |
| Gestionali e software | LIGHT · BASE · PLUS | Hosting, backup su due livelli con prova di ripristino, aggiornamenti di sicurezza. Dal Base, ore per richieste e modifiche. **[CG]** | Obbligatorio dalla pubblicazione. Primi tre mesi compresi nel progetto. **[CG]** |

**5. Cosa vale per tutti i piani**

- Ore incluse ogni mese per le vostre richieste, nei livelli che le prevedono. **[CG]**
- I difetti si correggono senza consumare le vostre ore. **[CG]**
- Dove c'è un agente AI, il piano è senza durata minima. **[CG]**
- Alla disdetta i dati restano vostri. **[CG]**

**6. Come funziona**

| Passo | Titolo | Riga |
|---|---|---|
| 1 | Ci scrivete | Una richiesta, una modifica, un dubbio. |
| 2 | Vi risponde chi ha costruito il sistema | Lo conosce già, e sa dove mettere le mani. |
| 3 | Interveniamo | E vi diciamo cosa abbiamo fatto. |

**7. Domande frequenti**

1. **Agria Care è obbligatorio?**
   È facoltativo per siti ed e-commerce. È obbligatorio dove c'è un assistente o un agente AI e per gestionali e software, con i primi tre mesi compresi nel progetto. **[CG]**
2. **Cosa succede se disdiciamo?**
   I dati restano vostri. Dove c'è un agente AI, il piano non ha durata minima. **[CG]**
3. **Le ore non usate?**
   `[DATO DA INSERIRE: cosa succede alle ore non usate nel mese, secondo le condizioni generali]`
4. **Potete seguire un sito fatto da altri?**
   `[DATO DA INSERIRE: se Agria Care si può attivare su siti e negozi non fatti da noi, e a quali condizioni]`
5. **Entro quanto rispondete a una richiesta?**
   `[DATO DA INSERIRE: tempi di risposta di Agria Care, se sono scritti nelle condizioni generali]`

**8. CTA a due schede** (`servizio-care-finale`)

---

## 7. Soluzioni

Pagine brevi. Ordine: hero, problema e risposta diretta, come lo risolviamo, per quali settori, un esempio, FAQ, CTA.

Gli esempi sono dichiarati come esempi: descrivono un flusso possibile, non un cliente.

### 7.1 Aumentare le prenotazioni dirette (`/soluzioni/prenotazioni-dirette`)

**Meta title**: Aumentare le prenotazioni dirette di hotel e agriturismi | Agria System

**Meta description**: Un sito collegato al channel manager, risposte immediate agli ospiti e contenuti che Google e le IA capiscono: così crescono le prenotazioni dirette.

**1. Hero**

- Briciole di pane: Home › Soluzioni › Prenotazioni dirette
- Etichetta: SOLUZIONE
- H1: Più prenotazioni dirette, meno commissioni ai portali.
- Sottotitolo: Chi vi ha già trovato prenota da voi: prezzi e disponibilità veri sul sito, risposte subito, pagamento pronto.
- Bottoni: "Parliamo del vostro progetto →" (`soluzione-prenotazioni-hero`) · "Scriveteci su WhatsApp"

**2. Il problema e la risposta**

- Il problema, in una frase: Gli ospiti vi trovano sui portali, vi cercano su Google e poi tornano sul portale a prenotare, perché sul sito non vedono prezzi e date.
- H2: Come si portano gli ospiti a prenotare dal sito?
- Risposta (53 parole): Mostrando sul sito gli stessi prezzi e le stesse disponibilità del channel manager, con un percorso breve fino al pagamento. Rispondendo subito alle domande, anche di notte e in più lingue. E scrivendo pagine che Google e le IA capiscono, così chi vi cerca per nome arriva da voi e non al portale.

**3. Come lo risolviamo**

| Passo | Cosa facciamo | Servizio |
|---|---|---|
| 1 | Un sito che porta fino al calendario, collegato al channel manager che usate già. | Sviluppo siti web → |
| 2 | Un assistente che risponde agli ospiti sul sito o su WhatsApp, in più lingue. | Chatbot e integrazioni AI → |
| 3 | Contenuti e dati che Google e le IA leggono, in ogni lingua del sito. | SEO, GEO e AEO → |

**4. Per quali settori**

Per le strutture ricettive: agriturismi, hotel, B&B, masserie, relais e strutture con spa. Link: "Strutture ricettive →"

**5. Un esempio vero**

Agriturismo La Mora, Assisi: dal sito si scelgono le date e si arriva direttamente al calendario con prezzi e disponibilità. Link: "Guardate il progetto →"

**6. Domande frequenti**

1. **Dobbiamo lasciare i portali?**
   No. I portali restano un canale. Il sito serve a far prenotare da voi chi vi ha già trovato e chi torna.
2. **Si può collegare al channel manager che usiamo?**
   Sì, nella maggior parte dei casi. Lo verifichiamo durante l'analisi e lo scriviamo nella proposta.
3. **Serve rifare tutto il sito?**
   Dipende dal sito. Dopo l'analisi vi diciamo se conviene migliorarlo o rifarlo.

**7. CTA a due schede** (`soluzione-prenotazioni-finale`)

---

### 7.2 Vendere vino e olio online e ai ristoranti (`/soluzioni/vendita-online-e-horeca`)

**Meta title**: Vendere vino e olio online e ai ristoranti | Agria System

**Meta description**: Un e-commerce su Shopify per i privati e un listino riservato per ristoranti, enoteche e negozi: ordini che arrivano completi, in Italia e all'estero.

**1. Hero**

- Briciole di pane: Home › Soluzioni › Vendere vino e olio online
- Etichetta: SOLUZIONE
- H1: Vendete vino e olio online, ai privati e ai ristoranti.
- Sottotitolo: Un negozio a nome vostro per chi compra da casa, un listino riservato per chi compra all'ingrosso.
- Bottoni: "Parliamo del vostro progetto →" (`soluzione-vendita-hero`) · "Scriveteci su WhatsApp"

**2. Il problema e la risposta**

- Il problema, in una frase: I privati non sanno come riordinare, e gli ordini di ristoranti e negozi arrivano per telefono e vanno ricopiati.
- H2: Come si vende vino e olio online a privati e ristoranti insieme?
- Risposta (50 parole): Con un solo negozio e due ingressi. I privati comprano dall'e-commerce, con pagamento e spedizione calcolati. Ristoranti, enoteche e negozi entrano nel listino riservato, vedono i loro prezzi e ordinano da soli. Gli ordini arrivano completi nello stesso posto. Agria System costruisce il negozio su Shopify, intestato alla vostra azienda. **[CG]**

**3. Come lo risolviamo**

| Passo | Cosa facciamo | Servizio |
|---|---|---|
| 1 | Il negozio online, con prodotti, pagamenti e spedizioni in Italia e all'estero. | Sviluppo e-commerce → |
| 2 | Il listino riservato per ristoranti, enoteche e negozi. | Sviluppo e-commerce → |
| 3 | Gli ordini che passano da soli agli strumenti che usate già. | Chatbot e integrazioni AI → |
| 4 | Le pagine che fanno trovare i vostri prodotti su Google e sulle IA. | SEO, GEO e AEO → |

**4. Per quali settori**

Nel settore vitivinicolo e per i frantoi e le aziende olivicole. Link: "Settore vitivinicolo →" · "Frantoi e aziende olivicole →"

**5. Un esempio**

Esempio di flusso: un ristorante entra nel listino riservato, sceglie tre etichette e conferma. L'ordine vi arriva con cliente, prezzi e quantità già a posto, e voi lo approvate.

**6. Domande frequenti**

1. **Servono due siti diversi?**
   No. È un solo negozio: i privati vedono i prezzi al pubblico, i clienti all'ingrosso entrano con il loro accesso.
2. **Accise e dogane?**
   Restano al vostro commercialista. Mercati, valute e spedizioni li configuriamo noi.
3. **Le fatture?**
   Restano sul gestionale fiscale che usate già. Il negozio prepara i dati dell'ordine.

**7. CTA a due schede** (`soluzione-vendita-finale`)

---

### 7.3 Rispondere ai clienti a ogni ora (`/soluzioni/assistente-ai`)

**Meta title**: Assistente AI che risponde ai clienti a ogni ora | Agria System

**Meta description**: Un assistente AI sul sito o su WhatsApp risponde ai vostri clienti a ogni ora e in più lingue, prepara richieste e ordini, e voi confermate con un clic.

**1. Hero**

- Briciole di pane: Home › Soluzioni › Assistente AI
- Etichetta: SOLUZIONE
- H1: Rispondete ai clienti a ogni ora, in ogni lingua.
- Sottotitolo: Un assistente che conosce la vostra azienda risponde subito. Per prenotazioni e ordini prepara tutto, e voi confermate con un clic.
- Bottoni: "Parliamo del vostro progetto →" (`soluzione-assistente-hero`) · "Scriveteci su WhatsApp"

**2. Il problema e la risposta**

- Il problema, in una frase: Le domande arrivano di sera e nei fine settimana, e chi aspetta una risposta nel frattempo prenota altrove.
- H2: Come si risponde ai clienti quando non c'è nessuno?
- Risposta (53 parole): Con un assistente AI sul sito o su WhatsApp, che usa le informazioni della vostra azienda e risponde a ogni ora, in più lingue. Alle domande risponde da solo. Per una prenotazione o un ordine prepara il riepilogo e ve lo passa per la conferma. Quando serve una persona, vi passa la conversazione.

**3. Come lo risolviamo**

| Passo | Cosa facciamo | Servizio |
|---|---|---|
| 1 | Raccogliamo le domande vere dei vostri clienti e le vostre risposte. | Chatbot e integrazioni AI → |
| 2 | Costruiamo l'assistente e lo proviamo su 30 domande vere prima della consegna. **[CG]** | Chatbot e integrazioni AI → |
| 3 | Lo colleghiamo a calendario, gestionale e pagamenti, dove serve. | Chatbot e integrazioni AI → |
| 4 | Lo controlliamo nel tempo. | Agria Care → |

**4. Per quali settori**

Per le strutture ricettive, nel settore vitivinicolo, per i frantoi e le aziende olivicole e per la ristorazione.

**5. Un esempio vero**

Il concierge AI dell'Agriturismo La Mora risponde agli ospiti sul sito. Link: "Provate il concierge di La Mora →" (`https://www.lamoraassisi.com/`, nuova scheda)

**6. Domande frequenti**

1. **L'assistente può sbagliare?**
   Usa solo le informazioni che gli diamo insieme, e quando non sa rispondere passa la conversazione a voi. Ogni mese controlliamo un campione di risposte vere. **[CG]**
2. **Quanto costano i consumi?**
   Sono intestati a voi, senza ricarichi, con un tetto di spesa che scegliete. **[CG]**
3. **Può prendere prenotazioni da solo?**
   Prepara tutto: date, extra, link di pagamento. La conferma resta a voi, con un clic.
4. **Funziona su WhatsApp?**
   Sì. Risponde sul sito, su WhatsApp, o su entrambi.

**7. CTA a due schede** (`soluzione-assistente-finale`)

---

### 7.4 Collegare il sito al gestionale (`/soluzioni/collegare-gestionale-e-sito`)

**Meta title**: Collegare il sito al gestionale e al channel manager | Agria System

**Meta description**: Integrazioni tra sito, gestionale, channel manager, pagamenti ed email: i dati passano da soli e smettete di ricopiarli. Lavoriamo sopra quello che usate già.

**1. Hero**

- Briciole di pane: Home › Soluzioni › Collegare sito e gestionale
- Etichetta: SOLUZIONE
- H1: Collegate il sito al gestionale che usate già.
- Sottotitolo: Prenotazioni, ordini e contatti passano da soli da uno strumento all'altro. Voi smettete di ricopiarli.
- Bottoni: "Parliamo del vostro progetto →" (`soluzione-integrazioni-hero`) · "Scriveteci su WhatsApp"

**2. Il problema e la risposta**

- Il problema, in una frase: La stessa prenotazione o lo stesso ordine viene scritto tre volte: nel gestionale, nel foglio dei pagamenti, nell'email di conferma.
- H2: Come si collega un sito al gestionale?
- Risposta (55 parole): Si parte da una verifica: cosa il vostro gestionale o channel manager permette di leggere e di scrivere. Poi si costruiscono i passaggi: la richiesta dal sito entra nel gestionale, parte il link di pagamento, parte l'email di conferma. Agria System lavora sopra gli strumenti che usate già e tiene un registro di ogni operazione.

**3. Come lo risolviamo**

| Passo | Cosa facciamo | Servizio |
|---|---|---|
| 1 | Verifichiamo che i vostri sistemi si possano collegare. | Chatbot e integrazioni AI → |
| 2 | Costruiamo i passaggi con regole fisse e registro delle operazioni. | Chatbot e integrazioni AI → |
| 3 | Dove manca uno strumento, lo costruiamo. | Gestionali e software → |
| 4 | Aggiorniamo i collegamenti quando i sistemi esterni cambiano. | Agria Care → |

**4. Per quali settori**

Per le strutture ricettive (sito e channel manager), nel settore vitivinicolo e per i frantoi (negozio, ordini e gestionale), per la ristorazione (sito, menù e pannello).

**5. Un esempio**

Esempio di flusso: una richiesta di soggiorno arriva dal sito, entra nel gestionale, l'ospite riceve il link per la caparra e, il giorno prima dell'arrivo, l'email con le indicazioni.

**6. Domande frequenti**

1. **Dobbiamo cambiare gestionale?**
   No. Lavoriamo sopra il gestionale e il channel manager che usate già.
2. **E se il nostro gestionale non si può collegare?**
   Ve lo diciamo dopo la verifica preliminare, prima di partire, insieme alle alternative.
3. **Cosa succede quando il gestionale si aggiorna?**
   Con Agria Care aggiorniamo noi i collegamenti quando i sistemi esterni cambiano. **[CG]**

**7. CTA a due schede** (`soluzione-integrazioni-finale`)

---

### 7.5 Passare da Excel a un gestionale (`/soluzioni/da-excel-a-gestionale`)

**Meta title**: Passare da Excel a un gestionale per cantine e frantoi | Agria System

**Meta description**: Dai fogli Excel a un software unico per conferimenti, ordini, degustazioni e listini. Si parte da un'analisi dei processi. Il gestionale fiscale resta il vostro.

**1. Hero**

- Briciole di pane: Home › Soluzioni › Da Excel a un gestionale
- Etichetta: SOLUZIONE
- H1: Passate da Excel a un gestionale fatto sul vostro lavoro.
- Sottotitolo: Un solo strumento al posto di fogli e quaderni, con i dati di tutti nello stesso posto.
- Bottoni: "Parliamo del vostro progetto →" (`soluzione-excel-hero`) · "Scriveteci su WhatsApp"

**2. Il problema e la risposta**

- Il problema, in una frase: Ogni persona ha il suo foglio, e per sapere com'è andata la settimana bisogna metterli insieme a mano.
- H2: Come si passa da Excel a un gestionale?
- Risposta (52 parole): Si parte dall'analisi dei processi: una mappa del lavoro di oggi e il perimetro scritto di cosa conviene costruire. Poi si costruisce lo strumento per un processo alla volta, con elenchi, schede, documenti PDF, utenti e permessi. I dati dei vostri fogli si importano. Il gestionale fiscale resta quello che usate già.

**3. Come lo risolviamo**

| Passo | Cosa facciamo | Servizio |
|---|---|---|
| 1 | L'analisi dei processi: mappa del lavoro di oggi e perimetro scritto. | Gestionali e software → |
| 2 | Lo strumento per il primo processo, con i dati importati dai vostri fogli. | Gestionali e software → |
| 3 | Gli altri processi, quando servono, sullo stesso sistema. | Gestionali e software → |
| 4 | Hosting, backup e aggiornamenti di sicurezza. | Agria Care → |

**4. Per quali settori**

Nel settore vitivinicolo (ordini, conferimenti, degustazioni), per i frantoi e le aziende olivicole (prenotazioni della molitura e conferimenti), per le strutture ricettive (extra ed esperienze), per la ristorazione (menù e allergeni).

**5. Un esempio**

Esempio di flusso: il registro dei conferimenti. Chi porta le olive viene registrato una volta, con data e quantità. Il documento esce in PDF, e a fine campagna il riepilogo è già pronto, esportabile in Excel.

**6. Domande frequenti**

1. **Perdiamo i dati dei nostri fogli?**
   No. Li importiamo nel nuovo strumento.
2. **Fatture e registro SIAN?**
   Restano sul gestionale fiscale che usate già.
3. **Possiamo continuare a usare Excel?**
   Sì. Ogni elenco si esporta in Excel quando vi serve.
4. **Da quale processo conviene partire?**
   Ve lo diciamo dopo l'analisi dei processi: di solito da quello che oggi vi porta via più ore.

**7. CTA a due schede** (`soluzione-excel-finale`)

---

## 8. Progetti, Su di noi, Contatti, blog, `llms.txt`

### 8.1 Progetti (`/progetti`)

**Meta title**: Progetti: siti realizzati per agriturismi e ristoranti | Agria System

**Meta description**: Due progetti online da aprire e provare: il sito in quattro lingue di un agriturismo ad Assisi e la piattaforma di un ristorante di Milano con menù dal QR.

- Briciole di pane: Home › Progetti
- H1: Progetti online, **fatti da noi.** (seconda parte in grigio)
- Sottotitolo: Due siti con clienti veri. Apriteli, provateli, e guardate cosa fa ogni pezzo.
- Bottone: "Parliamo del vostro progetto →" (`progetti-hero`)
- Fascia dei settori: come in home (punto 4.3).

**Scheda 1**

- Nome: Agriturismo La Mora
- Riga piccola: Assisi
- Tag: SITO WEB · PRENOTAZIONI · CONCIERGE AI · SEO E GEO · QUATTRO LINGUE

**Scheda 2**

- Nome: Il Ristorantino della Carne
- Riga piccola: Milano
- Tag: SITO WEB · MENÙ DIGITALE · PANNELLO DEL TITOLARE · RECENSIONI GOOGLE

CTA a due schede (`progetti-finale`).

---

### 8.2 Agriturismo La Mora (`/progetti/agriturismo-la-mora`)

**Meta title**: Agriturismo La Mora, Assisi: sito e concierge AI | Agria System

**Meta description**: Il sito dell'Agriturismo La Mora di Assisi: quattro lingue, prenotazione online integrata, concierge AI e contenuti fatti per Google e per le IA.

- Barra: "← Tutti i progetti"
- Nome: Agriturismo La Mora
- Due righe: Un agriturismo a pochi chilometri da Assisi. Abbiamo rifatto il sito: oggi parla quattro lingue e porta l'ospite fino al calendario delle prenotazioni.
- Riga "Servizi": SITO WEB · PRENOTAZIONI · CONCIERGE AI · SEO E GEO · QUATTRO LINGUE
- Schermata principale: `desktop-lingue.webp`

**Cosa abbiamo fatto**

- H2 (frase-manifesto): Un sito che si fa trovare, risponde agli ospiti e li porta a prenotare.

| Titolo | Riga |
|---|---|
| Quattro lingue | Italiano, inglese, francese e tedesco. |
| Prenotazione online integrata | Dal sito si scelgono le date e si arriva direttamente al calendario con prezzi e disponibilità. |
| Concierge AI | Risponde alle domande degli ospiti sul sito. È attivo: potete provarlo. |
| Contenuti per Google e per le IA | Dati strutturati, `llms.txt`, articoli sul territorio, recensioni Google e TripAdvisor mostrate sul sito. |
| Nuovo dominio | Il passaggio da agriturismoinassisi.it a lamoraassisi.com: abbiamo recuperato il vecchio dominio e l'abbiamo reindirizzato al nuovo. |
| Solo foto vere | Tutte le immagini sono della struttura. Nessuna foto stock, nessuna immagine generata. |
| Moduli che non salvano dati | I moduli del sito aprono WhatsApp o l'email e non salvano dati degli ospiti. |

**Anteprima delle pagine**

- H2: Anteprima delle pagine.
- Riga: Toccate i punti sulle schermate per vedere cosa fa ogni pezzo.
- Tour esistente, con i punti: Prenotazione · Concierge AI · Recensioni · Richieste su WhatsApp · Quattro lingue · Guide sul territorio.

I testi dei punti del tour vanno riallineati ai fatti verificati del Prompt 38 (decisione 10.6): oggi due punti ("Confronto prezzi" e "Collegato al PMS") e alcune righe ("versa la caparra sul sito", "anche di notte") dicono più di quello che il Prompt 38 autorizza. Proposta:

| Punto | Titolo | Testo nuovo |
|---|---|---|
| prenotazione | Prenotazione online. | L'ospite sceglie le date e arriva al calendario con prezzi e disponibilità. |
| concierge | Concierge AI. | Risponde alle domande degli ospiti sul sito. |
| recensioni | Recensioni. | Le recensioni di Google e TripAdvisor sono mostrate sul sito. |
| whatsapp | Richieste su WhatsApp. | Il modulo apre WhatsApp con la richiesta già scritta, e non salva dati degli ospiti. |
| lingue | Quattro lingue. | Italiano, inglese, francese e tedesco. |
| guide | Guide sul territorio. | Articoli su Assisi e sull'Umbria, per farsi trovare da chi organizza il viaggio. |
| confronto | — | Da togliere, salvo conferma di Matteo. |
| pms | — | Da togliere, salvo conferma di Matteo. |

**In breve**

| Dato | Fonte |
|---|---|
| **4** lingue | — |
| **176** pagine indicizzate | Google Search Console, dicembre 2026 |
| **2.819** clic da Google dal lancio di fine settembre | Google Search Console, dati al 17/12/2026 |

- Link: "Visitate il sito →" (`https://www.lamoraassisi.com`, nuova scheda)
- L'altro progetto: scheda del Ristorantino della Carne.
- CTA a due schede (`progetto-la-mora-finale`).

---

### 8.3 Il Ristorantino della Carne (`/progetti/il-ristorantino-della-carne`)

**Meta title**: Il Ristorantino della Carne, Milano: sito e menù | Agria System

**Meta description**: Un'unica piattaforma per sito, menù digitale dal QR in cinque lingue e pannello del titolare, che aggiorna piatti e allergeni dal telefono.

- Barra: "← Tutti i progetti"
- Nome: Il Ristorantino della Carne
- Due righe: Un ristorante di Milano. Abbiamo costruito un'unica piattaforma per sito, menù digitale dal QR e pannello del titolare.
- Riga "Servizi": SITO WEB · MENÙ DIGITALE · PANNELLO DEL TITOLARE · RECENSIONI GOOGLE
- Schermata principale: `desktop-google.webp`

**Cosa abbiamo fatto**

- H2 (frase-manifesto): Un'unica piattaforma che il titolare aggiorna dal telefono.

| Titolo | Riga |
|---|---|
| Una piattaforma sola | Sito, menù digitale dal QR e pannello del titolare vivono nello stesso sistema. |
| Menù in cinque lingue | Con allergeni e senza glutine. |
| Gestione dal telefono | Il titolare aggiorna piatti, allergeni e senza glutine in autonomia, anche più piatti insieme. |
| Recensioni Google sul sito | Vere, aggiornate da sole e mostrate a norma. |
| Schede allineate | Le stesse informazioni su Google e su TripAdvisor. |
| Da Shopify a una piattaforma fatta per il ristorante | Il ristorante non vende online: gli serviva uno strumento per sito e menù. Shopify resta la piattaforma con cui costruiamo gli e-commerce. |

**Anteprima delle pagine**

- H2: Anteprima delle pagine.
- Riga: Toccate i punti sulle schermate per vedere cosa fa ogni pezzo.
- Tour esistente, con i punti: Menù sempre aggiornato · Pannello dal telefono (schermata illustrativa) · QR al tavolo · Prenotazione del tavolo · Senza glutine · Trovato su Google.
- Testi dei punti: restano quelli approvati al Prompt 36, con due ritocchi (decisione 10.6): nel punto "Pannello dal telefono" resta la riga "Schermata illustrativa: il pannello vero è privato."; il punto "Trovato su Google e dagli assistenti AI" diventa "Scritto per Google e per le IA. Testi pensati per chi cerca la cotoletta alla milanese a Milano."

**In breve**

| Dato | Fonte |
|---|---|
| **5** lingue nel menù | — |
| PageSpeed da telefono **97–99** e Core Web Vitals superati | Misurati da noi al lancio sul sito in produzione, novembre 2026 |
| **Una** piattaforma per sito, menù e pannello | — |

- Link: "Visitate il sito →" (`https://www.ilristorantinodellacarne.it`, nuova scheda)
- L'altro progetto: scheda di La Mora.
- CTA a due schede (`progetto-ristorantino-finale`).

---

### 8.4 Su di noi (`/su-di-noi`)

**Meta title**: Su di noi: chi c'è dietro Agria System | Agria System

**Meta description**: Agria System unisce i sistemi digitali delle aziende di ospitalità, vino, olio e ristorazione. Sviluppo interno, sede a Perugia, progetti in tutta Italia.

**1. Apertura**

- Briciole di pane: Home › Su di noi
- H1: Uniamo i sistemi digitali di chi ospita, produce e cucina.
- Paragrafi grandi:
  1. Agria System sviluppa siti, e-commerce, gestionali e assistenti AI per le aziende dell'ospitalità, del vino, dell'olio e della ristorazione.
  2. Lavoriamo in quattro settori e basta. Conosciamo le loro stagioni, i loro canali di vendita e i loro strumenti, e quando arriviamo sappiamo già dove guardare.
  3. Siamo a Perugia e lavoriamo con aziende di tutta Italia.

**2. Foto di gruppo** (bianco e nero, raggio 16 px)

**3. Come lavoriamo**

- H2: Come lavoriamo. **Cinque regole, sempre le stesse.** (seconda frase in grigio)

| Titolo | Riga |
|---|---|
| Sviluppiamo internamente | Nessun subappalto. Chi costruisce il vostro sistema è chi vi risponde quando serve una modifica. |
| Quattro settori e basta | Strutture ricettive, vino, olio e ristorazione. Lavoriamo dove conosciamo il mestiere. |
| Prima l'analisi, poi la proposta | Guardiamo come lavorate oggi, poi scriviamo perimetro, tempi e condizioni. **[CG]** |
| Codice e dati restano vostri | Passano alla vostra azienda al saldo. Dominio e servizi a canone sono sempre intestati a voi. **[CG]** |
| Scegliamo i progetti che portano un risultato | Se un progetto non cambia il modo in cui lavorate o vendete, ve lo diciamo prima di partire e vi indichiamo cosa conviene fare. |

**4. I fondatori**

- H2: I fondatori.

| Nome | Ruolo | Riga |
|---|---|---|
| Matteo Garuzzo | Founder, CEO & CTO | Guida la strategia e l'architettura tecnica dei progetti. |
| Matteo De Pilla | Co-Founder, Head of Engineering & AI | Segue lo sviluppo del software, le integrazioni e i componenti AI. |
| Alessandro Poponi | Co-Founder, Head of Sales & Business Development | Segue i clienti dal primo contatto in poi. È lui a richiamarvi. |

Link LinkedIn di ciascuno: `[DATO DA INSERIRE: URL dei profili LinkedIn dei tre fondatori, se volete mostrarli]`

**5. I servizi** — fila breve con i sei titoli e i link.

**6. Approfondimenti** — i tre articoli più recenti del blog.

**7. CTA a due schede** (`su-di-noi-finale`)

---

### 8.5 Contatti (`/contatti`)

**Meta title**: Contatti: parliamo del vostro progetto | Agria System

**Meta description**: Scriveteci dal modulo o su WhatsApp: vi richiamiamo noi e, dopo l'analisi, vi mandiamo una proposta scritta con perimetro, tempi e condizioni.

**Colonna sinistra**

- Simbolo Agria in una tessera bianca.
- H1: Parliamo del vostro **progetto** (ultima parola in grigio)
- Sottotitolo: Due domande, poi i vostri recapiti. Vi richiamiamo noi.
- I tre passi:
  1. **Ci scrivete.** Dal modulo o su WhatsApp.
  2. **Vi richiamiamo noi.** Parliamo di come lavorate oggi e di cosa vi serve.
  3. **Vi mandiamo la proposta scritta.** Perimetro, tempi e condizioni, nero su bianco. **[CG]**
- Riga WhatsApp: "Preferite scrivere? WhatsApp: +39 366 344 5417" (`contatti-whatsapp`)
- Riga telefono: "Oppure chiamateci: +39 366 344 5417" (`contatti-telefono`)

**Colonna destra**

- Il modulo a due passi (punto 3.6), identificatore `contatti-modulo`.

**Domande frequenti**

1. **Cosa succede dopo l'invio?**
   Vi richiamiamo noi. Parliamo di come lavorate oggi e, dopo l'analisi, vi mandiamo una proposta scritta.
2. **Cosa serve per la prima telefonata?**
   Nessun documento. Basta sapere quali strumenti usate oggi e cosa vorreste cambiare. Se avete un sito, tenetelo aperto.
3. **Come trattate i dati che vi inviamo?**
   Li usiamo solo per rispondere alla vostra richiesta. Nessuna iscrizione a newsletter. I dettagli sono nell'[Informativa privacy](/privacy-policy).

La pagina non mostra l'indirizzo email e non ha calendari di prenotazione. La CTA a due schede in fondo non compare, perché la pagina è già il modulo.

---

### 8.6 Blog (`/blog`, `/blog/[slug]`)

Articoli e indirizzi restano identici. Cambia il modello grafico.

**Indice**

- Meta title e description: restano quelli di oggi.
- Briciole di pane: Home › Blog
- H1: Approfondimenti. **Guide pratiche per chi ospita, produce e cucina.** (seconda frase in grigio)
- Sottotitolo: Siti, e-commerce, gestionali e AI, spiegati con esempi dei nostri settori.
- Scheda articolo: immagine, tag del settore, titolo, data, tempo di lettura.

**Articolo**

- Briciole di pane: Home › Blog › titolo
- Riquadro a fine articolo: "Volete parlarne con noi?" · bottone "Parliamo del vostro progetto →" (`blog-articolo`) · "Scriveteci su WhatsApp"
- I riquadri CTA dentro gli articoli (per esempio "Volete vendere il vostro olio online?") restano come sono; i loro link puntano ai nuovi indirizzi dei servizi.
- "Articoli collegati": tre schede.

I link interni degli articoli verso gli indirizzi che cambiano vanno aggiornati al nuovo indirizzo, così nessun link interno passa da un redirect. È l'unica modifica al contenuto degli articoli.

---

### 8.7 `/llms.txt`

```
# Agria System

> Agria System sviluppa siti web, e-commerce, gestionali, chatbot e assistenti AI
> per strutture ricettive, cantine, frantoi e ristoranti in Italia, e li collega
> agli strumenti che l'azienda usa già.

## Chi siamo
Agria System ha sede a Perugia e lavora con aziende di tutta Italia.
Fondatori: Matteo Garuzzo (Founder, CEO & CTO), Matteo De Pilla (Co-Founder,
Head of Engineering & AI), Alessandro Poponi (Co-Founder, Head of Sales &
Business Development). Lo sviluppo è interno, senza subappalti.

## Per chi lavoriamo
- Strutture ricettive: agriturismi, hotel, B&B, masserie, relais, strutture con spa
- Settore vitivinicolo: cantine e aziende vitivinicole
- Frantoi e aziende olivicole
- Ristorazione: ristoranti, trattorie, osterie, pizzerie

## Servizi
- [Sviluppo siti web](https://agriasystem.com/servizi/sviluppo-siti-web): landing page, restyling, siti professionali collegati al sistema di prenotazione
- [Sviluppo e-commerce](https://agriasystem.com/servizi/sviluppo-ecommerce): negozi su Shopify intestati all'azienda, in Italia e all'estero
- [Chatbot e integrazioni AI](https://agriasystem.com/servizi/chatbot-e-integrazioni-ai): assistenti AI su sito e WhatsApp, automazioni tra sito, gestionale, pagamenti ed email
- [Gestionali e software](https://agriasystem.com/servizi/gestionali-e-software): strumenti per conferimenti, degustazioni, listini riservati; il gestionale fiscale resta quello dell'azienda
- [SEO, GEO e AEO](https://agriasystem.com/servizi/seo-geo-aeo): farsi trovare su Google e sulle IA
- [Agria Care](https://agriasystem.com/servizi/agria-care): assistenza e manutenzione

## Soluzioni
- [Aumentare le prenotazioni dirette](https://agriasystem.com/soluzioni/prenotazioni-dirette)
- [Vendere vino e olio online e ai ristoranti](https://agriasystem.com/soluzioni/vendita-online-e-horeca)
- [Rispondere ai clienti a ogni ora](https://agriasystem.com/soluzioni/assistente-ai)
- [Collegare il sito al gestionale](https://agriasystem.com/soluzioni/collegare-gestionale-e-sito)
- [Passare da Excel a un gestionale](https://agriasystem.com/soluzioni/da-excel-a-gestionale)

## Come lavoriamo
Prima l'analisi, poi una proposta scritta con perimetro, tempi e condizioni.
Codice e dati passano all'azienda cliente. Dominio e servizi a canone sono
intestati all'azienda cliente.

## Progetti
- [Agriturismo La Mora, Assisi](https://agriasystem.com/progetti/agriturismo-la-mora): sito in quattro lingue, prenotazione online integrata, concierge AI. Sito: https://www.lamoraassisi.com
- [Il Ristorantino della Carne, Milano](https://agriasystem.com/progetti/il-ristorantino-della-carne): un'unica piattaforma per sito, menù digitale dal QR in cinque lingue e pannello del titolare. Sito: https://www.ilristorantinodellacarne.it

## Contatti
- [Contatti](https://agriasystem.com/contatti)
- WhatsApp e telefono: +39 366 344 5417

## Altre pagine
- [Settori](https://agriasystem.com/settori)
- [Su di noi](https://agriasystem.com/su-di-noi)
- [Blog](https://agriasystem.com/blog)
```

Le frasi "Codice e dati passano all'azienda cliente" e seguenti sono **[CG]**.

---

### 8.8 Pagina promo (solo grafica)

Funzionamento, chiamate e testi restano identici. Cambiano solo font (Inter e IBM Plex Mono al posto di quelli attuali, se diversi), colori dei bottoni (accento `#7AE098` su testo ink) e raggi degli angoli, nel suo layout separato.

### 8.9 Privacy e cookie policy

Il testo segue alla lettera il punto 10 del Prompt 38. Il diff completo di `content/agria/legale.js` arriva nella Fase B, blocco 11, prima di pubblicare. In sintesi:

- escono Google Analytics 4 e HubSpot, in tutti i punti in cui compaiono;
- entra Vercel Web Analytics: statistiche aggregate, senza cookie e senza identificativi persistenti, base giuridica legittimo interesse, fornitore Vercel Inc.;
- il modulo invia i dati ad Agria Commercial, il nostro gestionale commerciale interno, su un server di netcup GmbH (Karlsruhe, Germania) in un data center nell'Unione Europea;
- nella cookie policy restano gli strumenti tecnici necessari e reCAPTCHA;
- la parte sul primo contatto via email resta com'è.

Due punti da chiarire con Matteo prima del diff (decisione 10.7):

- la privacy oggi dice che le videocall si prenotano tramite HubSpot. Con l'uscita di HubSpot dal codice e del calendario dal sito, quella frase va tolta;
- la memoria di sessione dell'assistente del sito (cookie policy, punto 2) resta solo se l'assistente attuale del sito resta. Il Prompt 38 non lo prevede nel nuovo design: se esce, esce anche quella riga.

---

## 9. Foto, dati da inserire, punti da allineare

### 9.1 Foto del team

Ho guardato tutti i 22 scatti di `C:\Users\matte\Agria\Brand\Foto team`. Gli originali non sono stati toccati. I provini qui sotto sono le uniche copie nel repository, in `docs/rifacimento/foto-team/`; le versioni per il sito (lato lungo 1.600 px, AVIF e WebP, bianco e nero uniforme) le esporto nella Fase B in `public/images/team/`.

![Provini 1: da "Alessandro Poponi - Commerciale" a IMG_8519](foto-team/provini-1.jpg)

![Provini 2: da IMG_8520 a IMG_8532](foto-team/provini-2.jpg)

Il servizio ha quattro serie di ritratti verticali e tre foto di gruppo orizzontali:

| Serie | Scatti | Com'è |
|---|---|---|
| A | `Alessandro Poponi - Commerciale.JPG` | Ritratto frontale, già in bianco e nero |
| B | `IMG_8509` – `IMG_8512` | Felpa girocollo scura, parete metallica; due di profilo, due frontali |
| C | `IMG_8513` – `IMG_8516`, `IMG_8527` – `IMG_8529` | Maglia scura, vetrata con riflessi |
| D | `IMG_8517` – `IMG_8519`, `IMG_8525` | Polo scura, occhiali con montatura scura |
| E | `IMG_8520`, `IMG_8523`, `IMG_8524` | Maglietta scura, occhiali con montatura chiara |
| Gruppo | `IMG_8530` – `IMG_8532` | Tre persone davanti alla vetrata |

**Scatti scelti**

| Uso | File | Perché |
|---|---|---|
| Foto di gruppo (Su di noi) | `IMG_8532.JPG` | Tutti e tre guardano in camera, il gruppo è compatto e regge il taglio largo. |
| Ritratto di Alessandro Poponi | `Alessandro Poponi - Commerciale.JPG` | Indicato dal Prompt 38. |
| Ritratto, serie C | `IMG_8514.JPG` | Frontale, luce uniforme sul viso. |
| Ritratto, serie D | `IMG_8518.JPG` | Frontale, espressione aperta. |
| Ritratto, serie B (riserva) | `IMG_8511.JPG` | Frontale, sorriso; fondo più contrastato degli altri. |
| Fila "Chi c'è dietro" (home), 6 scatti | `IMG_8510.JPG`, `IMG_8515.JPG`, `IMG_8519.JPG`, `IMG_8523.JPG`, `IMG_8525.JPG`, `IMG_8531.JPG` (taglio verticale al centro) | Alternano profilo, frontale e gruppo, e sono diversi dai ritratti di Su di noi. |

`[DATO DA INSERIRE: a quale persona corrisponde ciascuna serie di ritratti (B, C, D, E)]`. Non associo i nomi ai volti a occhio: mi serve la corrispondenza da Matteo, soprattutto per i ritratti di Matteo Garuzzo e Matteo De Pilla. Le serie di ritratti sono quattro e i fondatori tre: se una serie ritrae una persona che non va pubblicata, ditemelo e la tolgo anche dalla fila della home.

Il bianco e nero uniforme (stesso contrasto, stessa grana) serve anche a pareggiare la differenza tra la parete metallica e la vetrata.

### 9.2 Simbolo Agria

I file `public/images/brand/agria-logo-centered.svg` e `agria-logo-black-centered.svg` contengono un'immagine PNG dentro un contenitore SVG: non sono vettoriali veri. Quindi, come dice il Prompt 38:

- in Su di noi non metto la decorazione con il simbolo grande a tratto sottile;
- nella navbar e nel footer uso il logo com'è oggi;
- `[DATO DA INSERIRE: file vettoriale vero del simbolo Agria (SVG con tracciati), se esiste]`. Con quello, la decorazione si aggiunge in dieci minuti.

### 9.3 Schermate dei progetti

Solo materiale già nel repository (`public/progetti/la-mora`, `public/progetti/ristorantino`), catturato dai siti pubblicati il 1° dicembre 2026.

| Dove | File |
|---|---|
| Vetrina della home | `la-mora/desktop-lingue.webp`, `la-mora/mobile-prenotazione.webp`, `ristorantino/mobile-qr.webp` |
| Scheda La Mora (home, settori, servizi) | `la-mora/desktop-prenotazione.webp` |
| Scheda Ristorantino (home, settori, servizi) | `ristorantino/desktop-menu.webp` |
| Portfolio, scheda La Mora | `la-mora/desktop-lingue.webp` |
| Portfolio, scheda Ristorantino | `ristorantino/desktop-google.webp` |
| Pagina progetto La Mora | `la-mora/desktop-lingue.webp` in apertura, poi il tour |
| Pagina progetto Ristorantino | `ristorantino/desktop-google.webp` in apertura, poi il tour |
| Footer, miniature | `la-mora/desktop-lingue.webp`, `ristorantino/desktop-google.webp` |

Per le "schermate lunghe in cornici scorrevoli" della pagina progetto servono catture a pagina intera, che oggi non ci sono: le prendo dai due siti pubblici nella Fase B, come già fatto il 1° dicembre. Nomi e foto di chi recensisce restano coperti. Nelle schermate del Ristorantino con le recensioni, voto e numero di recensioni non devono leggersi: uso solo schermate in cui non compaiono.

### 9.4 Foto stock

La reference usa pochissime fotografie: quasi tutto è tipografia, tessere e illustrazioni. Seguo la stessa linea.

| Pagina | Immagine | Fonte |
|---|---|---|
| Home | Nessuna foto stock: vetrina con illustrazione e schermate vere | — |
| `/settori` | Nessuna: quattro pannelli con illustrazione a tratto | — |
| `/settori/strutture-ricettive` | Gazebo nel giardino di una villa | già nel repository (`settori/hospitality`) |
| `/settori/cantine` | Fondi di botti in una cantina sotterranea | già nel repository (`settori/cantine`) |
| `/settori/frantoi` | Olive verdi raccolte | già nel repository (`settori/frantoi`) |
| `/settori/ristorazione` | Foto di sala | già nel repository (`public/images/settori/ristorazione.jpg`) |
| Pagine servizio | Nessuna foto: icona grande a tratto e schemi in SVG | — |
| Pagine soluzione | Nessuna foto: schema del flusso in SVG | — |
| `/progetti` e pagine progetto | Solo schermate vere | — |
| `/su-di-noi` | Solo foto del team | — |
| `/contatti` | Nessuna | — |
| Blog | Le immagini degli articoli, come oggi | già nel repository |

Nelle pagine settore la foto stock sta nel pannello sotto l'hero, lontana dalla scheda progetto, con il credito in `/crediti-immagini`. Le foto stock che non servono più (`servizi/presence`, `servizi/commerce`, `servizi/automation`, `azienda/territorio`, le due in `public/images/software`, `servizi/seo-geo-strategy-hero.jpg`) escono dal repository e dai crediti nella Fase B.

### 9.5 Elenco dei `[DATO DA INSERIRE]`

| N. | Cosa serve | Dove va |
|---|---|---|
| 1 | Nomi dei livelli del servizio SEO, GEO e AEO, la situazione di ciascuno e il contenuto preciso (in arrivo da Matteo entro il 27/12) | `/servizi/seo-geo-aeo`, sezione livelli |
| 2 | URL della pagina LinkedIn aziendale e della scheda Google Business Profile | dati strutturati, `sameAs` |
| 3 | Entro quanto richiamiamo, se Matteo vuole scriverlo | messaggio dopo l'invio, FAQ dei contatti |
| 4 | A quale persona corrisponde ciascuna serie di ritratti (B, C, D, E) | Su di noi, home |
| 5 | File vettoriale vero del simbolo Agria | Su di noi (decorazione), navbar, footer |
| 6 | URL dei profili LinkedIn dei tre fondatori, se volete mostrarli | Su di noi, dati strutturati `Person` |
| 7 | Cosa succede alle ore di Agria Care non usate nel mese | `/servizi/agria-care`, FAQ 3 |
| 8 | Tempi di risposta di Agria Care, se scritti nelle condizioni generali | `/servizi/agria-care`, FAQ 5 |
| 9 | Se Agria Care si può attivare su siti e negozi non fatti da noi | `/servizi/agria-care`, FAQ 4 |
| 10 | Citazione del titolare di La Mora (testo, nome, ruolo, consenso scritto), se arriva | `content/v2/testimonials.js`; senza, la sezione non compare |

### 9.6 Elenco dei **[DA ALLINEARE ALLE CONDIZIONI GENERALI]**

Ogni riga è un fatto che sul sito diventa una promessa. Nel documento è segnato con **[CG]** in ogni punto in cui compare.

**Fatti comuni a tutti i servizi**

| N. | Promessa | Dove compare |
|---|---|---|
| 1 | Tre giri di revisione inclusi | striscia "In ogni progetto", "Come lavoriamo" |
| 2 | 60 giorni di garanzia sui difetti dalla consegna | striscia "In ogni progetto" |
| 3 | Codice e dati passano all'azienda al saldo | striscia, FAQ di servizi, Su di noi, home ("a nome vostro"), `llms.txt` |
| 4 | Dominio e servizi a canone sempre intestati all'azienda | striscia, FAQ siti, Su di noi, `llms.txt` |
| 5 | Testi scritti da noi | striscia, FAQ siti ed e-commerce, FAQ strutture ricettive |
| 6 | Formazione in videocall alla consegna | striscia, "Come lavoriamo", FAQ siti |
| 7 | Prima l'analisi, poi la proposta con perimetro, tempi e condizioni scritti | "Come lavoriamo", contatti, Su di noi, FAQ sui tempi |

**Servizi**

| N. | Promessa | Dove compare |
|---|---|---|
| 8 | E-commerce: negozio Shopify intestato all'azienda; prodotti, clienti e ordini nel suo account | `/servizi/sviluppo-ecommerce`, soluzione vendita, FAQ cantine |
| 9 | AI Essential: prova su 30 domande vere dei clienti prima della consegna | `/servizi/chatbot-e-integrazioni-ai`, soluzione assistente |
| 10 | Consumi dell'AI e di WhatsApp a nome dell'azienda, senza ricarichi, con tetto di spesa e avviso | `/servizi/chatbot-e-integrazioni-ai`, soluzione assistente |
| 11 | Software: ogni elenco si esporta in Excel e i dati sono dell'azienda | `/servizi/gestionali-e-software` |

**Agria Care**

| N. | Promessa | Dove compare |
|---|---|---|
| 12 | Siti: hosting, controllo della disponibilità, aggiornamenti di sicurezza, difetti corretti senza consumare ore; Plus con modifiche a pagine e contenuti; facoltativo | pagina Care, riquadro in siti |
| 13 | E-commerce: controllo del negozio, correzione dei difetti, esportazione mensile di prodotti, clienti e ordini; Plus con gestione e miglioramento; facoltativo | pagina Care, riquadro in e-commerce |
| 14 | Automazioni e AI: controllo dei workflow, aggiornamento dei collegamenti, tetto di spesa con avviso, aggiornamento del modello ritirato, controllo mensile di un campione di risposte vere | pagina Care, riquadro in chatbot, soluzioni |
| 15 | Automazioni e AI: Care obbligatorio dove c'è un assistente o un agente, primi tre mesi compresi nel progetto | pagina Care, chatbot |
| 16 | Software: hosting, backup su due livelli, prova di ripristino ogni tre mesi, aggiornamenti di sicurezza; ore per richieste e modifiche dal Base | pagina Care, riquadro in software |
| 17 | Software: Care obbligatorio dalla pubblicazione, primi tre mesi compresi | pagina Care, software |
| 18 | Ore incluse ogni mese nei livelli che le prevedono | pagina Care |
| 19 | Senza durata minima dove c'è un agente AI | pagina Care |
| 20 | Alla disdetta i dati restano dell'azienda | pagina Care |
| 21 | Il controllo continuo della SEO si fa con Agria Care | `/servizi/seo-geo-aeo` |

Nota sul punto 16: nella pagina Care il Prompt 38 dice "backup su due livelli con prova di ripristino"; nella pagina software dice "prova di ripristino ogni tre mesi". Ho tenuto le due formule dove il Prompt le mette: confermate che la frequenza trimestrale vale.

---

## 10. Decisioni che servono prima della Fase B

1. **Hero della home**: quale delle tre varianti (punto 4.1). Predefinita: la 2.
2. **Foto del team**: la corrispondenza serie → persona e l'OK sugli scatti scelti (punto 9.1).
3. **Tre redirect da decidere** (punto 1.3):
   - `/servizi/seo-geo-strategy` → propongo `/servizi/seo-geo-aeo`, la pagina che oggi tratta quell'argomento;
   - `/servizi/software-ai-su-misura` → propongo `/servizi/gestionali-e-software`;
   - `/portfolio` → propongo `/progetti`.

   Senza risposta applico il Prompt 38 alla lettera: le prime due vanno dove vanno oggi le loro costanti, la terza resta su `/settori`.
4. **Meta title della home**: 68 caratteri, senza marchio, per far stare tutti e quattro i tipi di cliente. Alternativa a 58 caratteri con un settore generico: "Siti, e-commerce e AI per ospitalità, vino, olio e ristoranti".
5. **Tempistica nel modulo**: resta nel passo 2 (come scritto) oppure esce dal modulo e si invia "Da definire".
6. **Testi dei tour dei progetti**: la proposta del punto 8.2 toglie da La Mora i punti "Confronto prezzi" e "Collegato al PMS" e ritocca quattro righe, perché dicono più dei fatti verificati nel Prompt 38. Se quei fatti sono veri e autorizzati, li tengo come sono.
7. **Privacy** (punto 8.9): tolgo la frase sulle videocall prenotate tramite HubSpot? Il 16 dicembre avevate deciso di tenerla finché HubSpot era acceso; con il Prompt 38 HubSpot esce dal codice e il calendario dal sito.
8. **Assistente del sito attuale** (il pannello di domande e risposte in `components/agria/assistant`): il Prompt 38 non lo nomina. Propongo di toglierlo: nel nuovo design i contatti sono modulo e WhatsApp, e un assistente a risposte fisse accanto alla demo "non è un assistente vero" confonderebbe. Se esce, esce anche la sua riga dalla cookie policy.
9. **Perugia in `/llms.txt`**: la regola dice che Perugia compare solo nel footer, in Su di noi e nei dati strutturati. Per le IA la sede è un dato utile, quindi l'ho messa nel file. Se preferite, la tolgo.
10. **Partita IVA nel footer**: l'ho tenuta nella riga finale perché è un obbligo di legge.

### Tre cose tecniche da sapere subito

1. **Invio di prova sull'anteprima: oggi verrebbe bloccato.** Ho controllato `lib/contact/recaptcha.js`: senza `RECAPTCHA_SECRET_KEY` la verifica risponde "non configurato" e la richiesta viene rifiutata. In più il controllo accetta solo i nomi di dominio elencati in `lib/contact/config.js`. Per la prova del punto 9.7 servono quindi, da parte vostra: le due chiavi reCAPTCHA nell'ambiente Preview, il dominio dell'anteprima nella console reCAPTCHA, e il mio OK ad aggiungere il dominio dell'anteprima all'elenco dei nomi accettati. Non tocco nulla finché non me lo dite.
2. **`dettaglioProvenienza`**: ho controllato `docs/modulo-sito.md` nel repository di Agria Commercial (in sola lettura). Il campo è già previsto: facoltativo, al massimo 200 caratteri, tagliato se più lungo, e la richiesta non viene mai rifiutata per questo campo. Dal lato del sito basta aggiungerlo al payload.
3. **`verify:copy`**: ho aggiunto le parole vietate nuove. Sul contenuto attuale del sito (cartella `content/`), che sarà sostituito nella Fase B, il controllo ora segnala le occorrenze vecchie: è atteso finché i file vecchi non escono.
