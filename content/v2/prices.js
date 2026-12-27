// =====================================================================
//  PREZZI DI PARTENZA pubblicati sul sito. Unica fonte: ogni testo li prende
//  da qui, e scripts/verifica-produzione.mjs segnala qualunque altra cifra.
//  Sono i prezzi standard più bassi dei cinque listini (dicembre 2026), quelli
//  che il cliente paga davvero. Mai qui: pacchetti promozionali e versioni
//  ridotte, che si presentano solo in trattativa.
//  Quando un listino cambia si aggiorna questo file, poi `updated` di
//  /costi-e-tempi (guides.js).
// =====================================================================
const eur = (value) => `${new Intl.NumberFormat('it-IT', { useGrouping: 'always' }).format(value)} €`;

export const prices = {
  landing: eur(1290),
  restyling: eur(1850),
  sito: eur(3490),
  shop: eur(1990),
  automazione: eur(1690),
  assistente: eur(3290),
  software: eur(2990),
  analisi: eur(490),
  visibilita: eur(1490),
  // canone mensile di Agria Care dove è obbligatorio, dal quarto mese
  careAssistente: eur(249),
  careSoftware: eur(49),
};
