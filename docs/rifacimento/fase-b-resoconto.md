# Rifacimento 2027 — Fase B, resoconto

Branch `rifacimento-2027`. Stato al 19 dicembre 2026. Niente è su `main`.

## Decisioni del 19/12 applicate (si aggiungono al documento dei testi v1)

1. Hero della home: variante 2.
2. Foto: scatti scelti confermati. Manca l'abbinamento serie → persona (vedi «Dati da inserire»).
3. Redirect: sì a tutti e tre.
4. Meta title della home da 68 caratteri; schema `WebSite` con `name` «Agria System».
5. «Tempistica» è la terza domanda del passo 1 del modulo.
6. Tour di La Mora senza «Confronto prezzi»; resta «Collegato al gestionale della struttura.».
7. Privacy: tolta la frase sulle videocall con HubSpot.
8. Assistente del sito rimosso, con `content/agria/assistente.js`, `lib/assistant/*` e la riga della cookie policy.
9. «Perugia» resta in `llms.txt`. 10. Partita IVA nel footer.

Correzioni a–f applicate nei file dati (`content/v2/`). I punti [CG] stanno in un solo posto per servizio (`content/v2/terms.js`): le verifiche di De Pilla si applicano lì.

## Blocchi

| Blocco | Stato | Controllo |
| --- | --- | --- |
| 1. Design system v2 (token, bottoni, etichette, `/design-system`) | fatto | 5 larghezze ok |
| 2. Navbar, megamenu, menu mobile, footer, barra mobile | fatto | hover, tastiera, Esc ok |
| 3. File dati `content/v2/` e controllo dei campi in `verify:copy` | fatto | 0 errori |
| 4. Home | fatto | 5 larghezze ok |
| 5. Progetti (elenco e scheda) | fatto | 5 larghezze ok |
| 6. Settori (elenco e 4 pagine) | fatto | 5 larghezze ok |
| 7. Servizi (elenco, 5 pagine, Agria Care) | fatto | 5 larghezze ok |
| 8. Soluzioni (5 pagine) | fatto | 5 larghezze ok |
| 9. Su di noi, Contatti, blog, legali, 404 | fatto | 5 larghezze ok |
| 10. Modulo in due passi (pagina, pannello, scheda finale), provenienza, eventi | fatto | invio simulato ok; invio vero da fare in anteprima |
| 11. Via GA4, consenso, banner e HubSpot; Vercel Web Analytics; privacy e cookie | fatto | `verifica-produzione` ok |
| 12. Redirect, sitemap, JSON-LD, `llms.txt`, script di verifica | fatto | `verify-migration` ok |

`/promo`: stesso comportamento; allineati solo titoli (peso 500), raggi e pulsante principale.

## Verifiche (build di produzione in locale)

- `next build`: compilata. JavaScript iniziale: home 106 kB (prima 111), contatti 113 (122), scheda progetto 110 (115), le altre 103 (113).
- `npm run verify:copy`: 0 errori, 0 avvisi, 3 eccezioni dichiarate; campi dei file dati: 0 errori, 15 avvisi.
- `scripts/verifica-produzione.mjs`: 61 controlli superati, 0 non superati.
- `scripts/verify-migration.mjs`: 88 righe della mappa, 48 regole, 41 indirizzi in sitemap, tutto superato.
- `next lint`: nessun errore.
- Eventi: `cta_click`, `modulo_passo1`, `modulo_inviato`, `whatsapp_click` registrati con le sole proprietà `cta` e `pagina`.

## Dati da inserire

- Abbinamento serie di ritratti B, C, D, E → persona (nel messaggio i nomi erano rimasti `[NOME]`). Per i due Matteo la pagina usa per ora le foto già sul sito.
- SEO: nome, situazione e contenuto dei livelli 1 e 2 (entro il 27/12).
- Agria Care: ore non usate, attivazione su siti non nostri, tempi di risposta.
- Indirizzo della scheda Google Business Profile.
- Non bloccanti: logo vettoriale, LinkedIn dei fondatori, citazione di La Mora.

## Da sapere

- **Termini e condizioni**, sezione 4: cita ancora «HubSpot per la ricezione delle richieste e il calendario delle videocall». Non l'ho toccata perché i termini devono restare invariati: va deciso.
- **Blog**: i collegamenti interni puntano ai nuovi indirizzi; nel corpo di alcuni articoli il testo del collegamento usa ancora i nomi interni («Digital Commerce»). Testi non modificati.
- **CLS e caratteri**: il primo controllo dava spostamenti su 8 combinazioni pagina/larghezza su 150 (fino a 0,095), tutti dovuti all'arrivo dei caratteri. Corretti: breadcrumb su una riga, ripiego a passo fisso per Plex Mono, larghezze dei titoli in `em`, e Inter con `display: 'optional'` nel layout del sito. Effetto di `optional`: alla prima visita su rete lenta la pagina può restare sul carattere di ripiego fino alla pagina successiva; in cambio il CLS è 0,000 sulle pagine ricontrollate, anche con i caratteri ritardati di 1,5 s. Se preferite Inter sempre, si torna a `swap` cambiando una parola in `app/(site)/layout.jsx`.
- **Variabili su Vercel**, da eliminare dopo il lancio (non le tocco): `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `HUBSPOT_PRIVATE_APP_TOKEN`, `HUBSPOT_MANAGER_OWNER_ID`. Nuova, solo in Preview: `CONTACT_EXTRA_HOSTNAMES`. Il codice non usa più nemmeno `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` e `DATABASE_URL` (nessuna occorrenza nel repository).
- File eliminati: elenco in `docs/rifacimento/file-eliminati.txt`.
