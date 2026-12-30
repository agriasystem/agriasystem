// =====================================================================
//  /llms.txt (Prompt 38, punto 6.8; testo approvato nel documento della
//  Fase A, punto 8.7). Servito da app/llms.txt/route.js. Le frasi soggette
//  a verifica arrivano da content/v2/terms.js (LLMS).
// =====================================================================

import { LLMS } from './terms.js';
import { contact } from './site.js';
import { faq } from './home.js';
import { getGuide } from './guides.js';
import { subServicePath, subServicesOf } from './subservices.js';

// Distinzione dall'azienda agricola dal nome quasi uguale: serve ai motori di
// ricerca e agli assistenti AI. Usata anche da lib/schema.js.
export const DISAMBIGUATION =
  'Agria System (Perugia) è un marchio che si occupa di sviluppo software, siti ed e-commerce. Non ha alcun legame con Agrisystem, azienda di Lamezia Terme che opera nella nutrizione delle colture, e non produce né vende concimi o prodotti per l\'agricoltura.';

const SITE = 'https://agriasystem.com';
const complessi = getGuide('progetti-complessi');

// sotto-servizi, rientrati sotto il loro servizio
const subs = (parent) => subServicesOf(parent).map((item) => `  - [${item.title}](${SITE}${subServicePath(item)}): ${item.answer.a.split('. ')[0].replace(/\.$/, '')}`).join('\n');

export const llmsText = `# Agria System

> Agria System sviluppa siti web, e-commerce, gestionali e assistenti AI per
> strutture ricettive, ristoranti, cantine e frantoi in Italia. Lavora insieme
> al gestionale che l'azienda usa già, per portare prenotazioni e ordini diretti
> e ridurre la dipendenza dai portali.

## Chi siamo
Agria System ha sede a Perugia e lavora con aziende di tutta Italia.
La guidano i fondatori: Matteo Garuzzo (Founder, CEO & CTO), Matteo De Pilla
(Co-Founder, Head of Engineering & AI) e Alessandro Poponi (Co-Founder, Head of
Sales & Business Development). Per ogni progetto compongono una squadra con le
competenze necessarie e indicano un responsabile tecnico, che resta lo stesso
dall'analisi all'assistenza.

${DISAMBIGUATION}

## Per chi lavoriamo
- [Strutture ricettive](${SITE}/settori/strutture-ricettive): agriturismi, hotel, B&B, masserie, relais e strutture con spa
- [Ristorazione](${SITE}/settori/ristorazione): ristoranti, trattorie, osterie e pizzerie
- [Settore vitivinicolo](${SITE}/settori/cantine): cantine e aziende vitivinicole
- [Frantoi e aziende olivicole](${SITE}/settori/frantoi): frantoi e aziende che vendono olio a privati, negozi e ristoranti

## Servizi
- [Sviluppo siti web](${SITE}/servizi/sviluppo-siti-web): landing page, restyling e siti professionali che portano l'ospite al sistema di prenotazione della struttura con un link o un widget
${subs('sviluppo-siti-web')}
- [Sviluppo e-commerce](${SITE}/servizi/sviluppo-ecommerce): negozi su Shopify intestati all'azienda, per vendere vino e olio in Italia e all'estero
${subs('sviluppo-ecommerce')}
- [Chatbot e integrazioni AI](${SITE}/servizi/chatbot-e-integrazioni-ai): assistenti AI che rispondono sul sito o su WhatsApp e automazioni tra gli strumenti che lo permettono
${subs('chatbot-e-integrazioni-ai')}
- [Gestionali e software](${SITE}/servizi/gestionali-e-software): strumenti per conferimenti, degustazioni e listini riservati, mentre il gestionale fiscale resta quello dell'azienda
${subs('gestionali-e-software')}
- [Posizionamento su Google e AI (SEO, GEO e AEO)](${SITE}/servizi/seo-geo-aeo): indicizzazione, posizionamento e contenuti per farsi trovare su Google e nelle risposte degli assistenti AI
- [Agria Care](${SITE}/servizi/agria-care): assistenza e manutenzione

## Piattaforme con cui lavoriamo
- Shopify per gli e-commerce
- Stripe per i pagamenti online
- WhatsApp Business per i messaggi con i clienti

## Soluzioni
- [Aumentare le prenotazioni dirette](${SITE}/soluzioni/prenotazioni-dirette): il sito porta al booking engine già in uso con un link o un widget, senza collegarsi al channel manager
- [Vendere vino e olio online e ai ristoranti](${SITE}/soluzioni/vendita-online-e-horeca): un solo negozio Shopify per i privati e per i professionisti, con un listino riservato
- [Rispondere ai clienti a ogni ora](${SITE}/soluzioni/assistente-ai): prima risposta ai clienti sul sito o su WhatsApp, con passaggio a una persona
- [Collegare il sito al gestionale](${SITE}/soluzioni/collegare-gestionale-e-sito): verifica preliminare e collegamento dei soli sistemi che lo permettono
- [Passare da Excel a un gestionale](${SITE}/soluzioni/da-excel-a-gestionale): un processo alla volta, mentre fatture e registro SIAN restano sul gestionale fiscale

## Come lavoriamo
${LLMS.proposta}
${LLMS.proprieta} ${LLMS.dominio}

## Progetti complessi e più progetti insieme
${complessi.answer.q}
${complessi.answer.a}
${complessi.faq.slice(0, 5).map((f) => `- ${f.q} ${f.a}`).join('\n')}
- [Come seguiamo i progetti complessi](${SITE}/progetti-complessi)

## Prima di decidere
- [Integrazioni](${SITE}/integrazioni): per ogni strumento, come si collega, che cosa serve all'azienda e dove si ferma il collegamento
- [Costi e tempi](${SITE}/costi-e-tempi): da che cosa dipendono prezzo e durata, che cosa è compreso e quali spese restano a parte

## Progetti
- [Villa Relax, Assisi](${SITE}/progetti/villa-relax): sito di una villa in affitto con un modello 3D della casa, sviluppato internamente, che l'ospite apre piano per piano e stanza per stanza. Sito: https://www.villaassisi.it
- [Agriturismo La Mora, Assisi](${SITE}/progetti/agriturismo-la-mora): sito in quattro lingue con un widget che apre il calendario del sistema di prenotazione, un concierge AI attivo, le recensioni di Google e un link a TripAdvisor. Sito: https://www.lamoraassisi.com
- [Il Ristorantino della Carne, Milano](${SITE}/progetti/il-ristorantino-della-carne): un'unica piattaforma per sito, menu digitale dal QR in cinque lingue e pannello del titolare. Sito: https://www.ilristorantinodellacarne.it

## Domande frequenti
${faq.items.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Contatti
- [Contatti](${SITE}/contatti): poche domande e i vostri recapiti, poi una telefonata gratuita e una proposta scritta
- WhatsApp e telefono: ${contact.phone}

## Altre pagine
- [Tutti i settori](${SITE}/settori)
- [Tutti i servizi](${SITE}/servizi)
- [Tutti i progetti](${SITE}/progetti)
- [Su di noi](${SITE}/su-di-noi): fondatori, metodo di lavoro e domande sull'azienda
- [Blog](${SITE}/blog): guide per strutture ricettive, ristoranti, cantine e frantoi, firmate da Matteo Garuzzo
- [Calcolatore delle commissioni Booking](${SITE}/blog/commissioni-booking): quanto costa Booking in un anno e quante prenotazioni possono passare dal sito della struttura
- [Versione estesa di questo file](${SITE}/llms-full.txt): le risposte di tutte le pagine in un solo documento
`;
