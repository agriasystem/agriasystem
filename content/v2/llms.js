// =====================================================================
//  /llms.txt (Prompt 38, punto 6.8; testo approvato nel documento della
//  Fase A, punto 8.7). Servito da app/llms.txt/route.js. Le frasi soggette
//  a verifica arrivano da content/v2/terms.js (LLMS).
// =====================================================================

import { LLMS } from './terms.js';
import { contact } from './site.js';

const SITE = 'https://agriasystem.com';

export const llmsText = `# Agria System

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
- [Sviluppo siti web](${SITE}/servizi/sviluppo-siti-web): landing page, restyling, siti professionali collegati al sistema di prenotazione
- [Sviluppo e-commerce](${SITE}/servizi/sviluppo-ecommerce): negozi su Shopify intestati all'azienda, in Italia e all'estero
- [Chatbot e integrazioni AI](${SITE}/servizi/chatbot-e-integrazioni-ai): assistenti AI su sito e WhatsApp, automazioni tra sito, gestionale, pagamenti ed email
- [Gestionali e software](${SITE}/servizi/gestionali-e-software): strumenti per conferimenti, degustazioni, listini riservati; il gestionale fiscale resta quello dell'azienda
- [SEO, GEO e AEO](${SITE}/servizi/seo-geo-aeo): farsi trovare su Google e sulle IA
- [Agria Care](${SITE}/servizi/agria-care): assistenza e manutenzione

## Soluzioni
- [Aumentare le prenotazioni dirette](${SITE}/soluzioni/prenotazioni-dirette)
- [Vendere vino e olio online e ai ristoranti](${SITE}/soluzioni/vendita-online-e-horeca)
- [Rispondere ai clienti a ogni ora](${SITE}/soluzioni/assistente-ai)
- [Collegare il sito al gestionale](${SITE}/soluzioni/collegare-gestionale-e-sito)
- [Passare da Excel a un gestionale](${SITE}/soluzioni/da-excel-a-gestionale)

## Come lavoriamo
${LLMS.proposta}
${LLMS.proprieta} ${LLMS.dominio}

## Progetti
- [Agriturismo La Mora, Assisi](${SITE}/progetti/agriturismo-la-mora): sito in quattro lingue, prenotazione online integrata, concierge AI. Sito: https://www.lamoraassisi.com
- [Il Ristorantino della Carne, Milano](${SITE}/progetti/il-ristorantino-della-carne): un'unica piattaforma per sito, menù digitale dal QR in cinque lingue e pannello del titolare. Sito: https://www.ilristorantinodellacarne.it

## Contatti
- [Contatti](${SITE}/contatti)
- WhatsApp e telefono: ${contact.phone}

## Altre pagine
- [Settori](${SITE}/settori)
- [Su di noi](${SITE}/su-di-noi)
- [Blog](${SITE}/blog)
`;
