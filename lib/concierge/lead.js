import { SECTORS, fullPhone, validateFields } from '@/lib/contact/fields';
import { PRIVACY_NOTE, provenance } from '@/lib/contact/agria-commercial';
import { clean, pageUrl } from '@/lib/contact/request';
import { concierge } from '@/content/v2/concierge';

// Recapiti e conversazione del concierge → richiesta per Agria Commercial.
// Stessi campi del modulo contatti, ridotti a quelli che il gestionale pretende
// per aprire la scheda (docs/modulo-sito.md del suo repository): nome e cognome,
// azienda, settore, email, telefono. Niente altro. Solo lato server.

export const KINDS = { domanda: 'ha scritto una domanda', persona: 'chiede di parlare con una persona' };
const MAX_QUESTION = 500;
const MAX_TURNS = 20;

export function readLead(input) {
  const full = clean(input.nome, { max: 121 });
  const [nome, ...rest] = full.split(' ');
  const cognome = rest.join(' ');
  const values = {
    nome,
    cognome,
    azienda: clean(input.azienda),
    settore: clean(input.settore),
    email: clean(input.email).toLowerCase(),
    prefisso: clean(input.prefisso),
    telefono: clean(input.telefono),
    privacy: input.privacy === true,
  };
  const errors = validateFields(values, ['nome', 'cognome', 'azienda', 'settore', 'email', 'telefono', 'privacy']);
  // nel concierge nome e cognome stanno in un campo solo
  if (errors.nome || errors.cognome) {
    delete errors.cognome;
    errors.nome = concierge.prechat.errors.nome;
  }
  if (!Object.hasOwn(KINDS, input.tipo)) errors.tipo = 'Richiesta non valida.';
  const domanda = clean(input.domanda, { max: MAX_QUESTION });
  const turns = (Array.isArray(input.conversazione) ? input.conversazione : [])
    .slice(-MAX_TURNS)
    .map((turn) => ({ d: clean(turn?.d, { max: MAX_QUESTION }), r: clean(turn?.r, { max: 200 }) }))
    .filter((turn) => turn.d);
  const lead = { ...values, tipo: input.tipo, domanda, turns, phone: fullPhone(values), pageUri: pageUrl(input.pageUri), origine: input.origine, cta: `concierge-${input.tipo}` };
  return { errors, lead };
}

// Testo per chi richiama: prima la domanda, poi come è andata la conversazione.
function description({ tipo, domanda, turns }) {
  const history = turns.map((turn, i) => `${i + 1}. ${turn.d}\n   ${turn.r ? `Risposta data: ${turn.r}` : 'Nessuna risposta pronta'}`);
  return [
    `Dal concierge del sito: ${KINDS[tipo]}.`,
    domanda ? `Domanda: ${domanda}` : null,
    history.length ? `\nConversazione:\n${history.join('\n')}\n` : null,
    PRIVACY_NOTE,
  ]
    .filter(Boolean)
    .join('\n')
    .slice(0, 5000);
}

export function conciergePayload(lead, submissionId) {
  return {
    id: submissionId,
    settore: SECTORS.find((sector) => sector.value === lead.settore)?.agria || 'altro',
    azienda: lead.azienda,
    sitoWeb: null,
    descrizione: description(lead),
    nome: lead.nome,
    cognome: lead.cognome,
    email: lead.email,
    telefono: `${lead.prefisso} ${lead.telefono}`.trim(),
    privacy: lead.privacy === true,
    pagina: lead.pageUri || null,
    dettaglioProvenienza: provenance(lead),
  };
}

// Righe dell'email al team, spedita solo se Agria Commercial non registra
export const conciergeRows = (lead) => [
  ['Nome e cognome', `${lead.nome} ${lead.cognome}`],
  ['Azienda', lead.azienda],
  ['Email', lead.email],
  ['Telefono', lead.phone],
  ['Settore', lead.settore],
  ['Provenienza', provenance(lead) || '—'],
  ['Richiesta', description(lead)],
];
