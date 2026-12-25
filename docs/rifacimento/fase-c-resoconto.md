# Rifacimento 2027 — Fase C, resoconto (Prompt 39)

Ramo `rifacimento-2027`, 25 dicembre 2026. Niente è su `main`: l'unione aspetta il messaggio «VIA LIBERA».

## Cosa è cambiato

### Parte 1 — Promesse contrattuali (catalogo v1.1 del 22/12/2026)

- `content/v2/terms.js`: garanzia «dal collaudo», proprietà («I dati sono vostri da subito. Il codice passa a voi al saldo.»), testi, formazione, metodo di Su di noi, frasi di `llms.txt`.
- Formazione: resta su e-commerce e su gestionali e software; tolta da chatbot e integrazioni AI; aggiunta come nota ai livelli Essential e Complete della pagina SEO.
- Siti: «in una lingua», «fino a 8 pagine in una lingua», nuovo testo del Sito Professionale. Allineate anche la risposta diretta e la FAQ «Di chi sono il sito e il dominio?».
- E-commerce: limiti di Shop Basic, Essential e Complete; frase sulle camere in un solo posto (`ECOMMERCE.camere`).
- Chatbot e integrazioni AI: limiti dei tre livelli; `AI.careObbligo`, `AI.care`, `AI.careTable`; `AI.campione` ora inizia con «Con Agria Care Plus».
- Gestionali e software: il CRM esce dai livelli (da cinque a quattro) e diventa una riga «SERVIZIO AGGIUNTIVO» sotto i livelli; nuovo `SOFTWARE.careTable`.
- Agria Care: durata e disdetta in un'unica frase; nuovo `CARE.obbligo`, usato anche in fondo alla risposta «Cos'è Agria Care?»; quinto piano «Visibilità»; le tre FAQ al posto dei dati mancanti.
- `updated` a `2026-12-25` per i sei servizi, l'indice `/servizi`, Su di noi, Contatti e la soluzione «Assistente AI».

### Parte 2 — `/servizi/seo-geo-aeo`

- «Per chi è», quattro livelli con elenco puntato (campo nuovo `includes`, più `note` per livello e `extras` per la riga «Si può aggiungere»), tre casi, sezione «Come misuriamo», `SEO.care`, nove FAQ (tre rimaste, sei nuove), FAQPage nel JSON-LD.
- Gli altri servizi usano lo stesso componente senza cambiamenti: i campi nuovi sono facoltativi.

### Parte 3 — Design

- Navbar, megamenu e menu mobile scuri (`agria-ink`), anello di focus verde chiaro; pulsante WhatsApp a contorno accanto al pulsante principale, con messaggio della pagina ed evento `whatsapp_click`. Tra 1024 e 1279 px il pulsante mostra solo l'icona, per non mandare a capo le voci.
- Schede progetto: hero su due colonne, pulsante principale «Parliamo del vostro progetto» (id `la-mora-hero`, `ristorantino-hero`), «Visitate il sito» a contorno in una nuova scheda, elenco Settore / Luogo / Cosa abbiamo fatto / Sito.
- `/contatti`: da telefono titolo, modulo, poi passi e recapiti; un solo riquadro con il numero e i pulsanti WhatsApp e «Chiamateci».
- Riquadro scuro della CTA finale: tre passi numerati, pulsante in fondo.
- Spazio verticale delle sezioni: `clamp(32px, 4vw, 56px)` (token `v2-sec`).
- Blocco «Cos'è» delle pagine servizio su due colonne da desktop.
- Inter con `display: 'swap'` e `adjustFontFallback` attivo.
- Fondatori: i tre ritratti avevano già lo stesso rapporto (4:5) e `object-cover`; tolti i commenti `[DATO DA INSERIRE]` da `about.js`.

### Parte 4 — Legale, blog, JSON-LD

- Termini, sezione 4: via HubSpot e calendario; le richieste «le riceve Agria Commercial, il nostro gestionale commerciale interno, ospitato su un server di netcup GmbH in Germania». Termini, privacy e cookie policy datati 25 dicembre 2026.
- Blog: sette testi di collegamento rinominati in sette articoli.
- Organization: `founder` con tre Person e ruolo; `address` con sole località, provincia e paese; via `streetAddress`, `postalCode`, `geo`, `hasMap` e `openingHoursSpecification`. `scripts/verifica-produzione.mjs` controlla entrambe le cose.

## Esito dei controlli (build di produzione pulita, in locale)

| Controllo | Esito |
| --- | --- |
| `next build` | compilata; JavaScript iniziale invariato (home 106 kB, contatti 113, scheda progetto 110, le altre 103) |
| `next lint` | nessun errore |
| `npm run verify:copy` | 0 errori, 0 avvisi, 3 eccezioni dichiarate; campi dei file dati 0 errori, 6 avvisi |
| `scripts/verifica-produzione.mjs` | 62 controlli superati, 0 non superati |
| `scripts/verify-migration.mjs` | tutti i controlli superati |
| Output della build (45 pagine HTML e RSC) | zero «[DATO DA INSERIRE», zero «HubSpot», zero «Digital Presence / Commerce / Automation» come testo |
| CLS, caratteri ritardati di 1,5 s | 0,000 su home, `/servizi/seo-geo-aeo`, `/servizi/agria-care`, `/servizi/sviluppo-siti-web`, scheda La Mora e `/contatti`, a 390 e a 1440 px |
| 30 pagine × 5 larghezze | nessuno scorrimento orizzontale, un solo H1 |
| Megamenu, menu mobile, pannello, modulo | funzionano con mouse e tastiera (invio simulato) |
| `/promo` | 200, `noindex, nofollow`, `Referrer-Policy: no-referrer` |

## Da sapere

- **CLS con Inter in `swap`.** Sulle pagine chieste è zero. Nel giro completo restano otto combinazioni pagina/larghezza con uno spostamento all'arrivo del carattere, tutte sotto 0,1: `/crediti-immagini` a 360 px (0,095), `/su-di-noi` a 1440 (0,068), un articolo del blog a 360 (0,061), `/soluzioni/da-excel-a-gestionale` a 390 (0,061), `/soluzioni/prenotazioni-dirette` a 1440 (0,053), `/servizi/gestionali-e-software` a 390 (0,040), `/note-legali` a 768 (0,038), `/settori/frantoi` a 360 (0,024).
- **Etichette in Plex Mono.** «DIGITAL PRESENCE» e le altre restano come piccole etichette in maiuscolo, come da Prompt 38: nell'output non compaiono in nessun'altra forma.
- **Due ritocchi fuori dal solo testo del collegamento**, necessari per arrivare a zero occorrenze: nell'articolo sul chatbot «costruiamo con Digital Automation» è diventato «costruiamo con il servizio chatbot e integrazioni AI»; in «software per agriturismi» «con la [Digital Automation]» è diventato «con il servizio [chatbot e integrazioni AI]».
- **«riposte»** («le venti domande riposte…») è scritto come nel prompt, in tre punti di `terms.js`.
- **«videocall»** compare ancora solo in `/promo`, che non andava toccata.
- **Siti, frasi non in elenco e lasciate com'erano:** la meta description e il sottotitolo parlano ancora di «collegamento al sistema di prenotazione» e «lo colleghiamo», mentre il livello Sito Professionale ora dice «link o widget».
- **Footer.** È rimasto chiaro: la navbar usa il fondo delle sezioni scure (`agria-ink`).
- **Dato ancora mancante:** indirizzo della scheda Google Business Profile (non compare nel sito finché manca).
- **Non fatto in questa fase:** Lighthouse e invio vero del modulo dall'anteprima.

## Variabili Vercel da eliminare dopo il lancio (le elimina Matteo)

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `HUBSPOT_PRIVATE_APP_TOKEN`
- `HUBSPOT_MANAGER_OWNER_ID`
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`: il codice non le usa più (nessuna occorrenza nel repository).

`CONTACT_EXTRA_HOSTNAMES` serve solo in Preview e resta vuota in produzione.
