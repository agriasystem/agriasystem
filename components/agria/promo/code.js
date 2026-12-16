// Codice personale e indirizzi usati dal browser nella pagina /promo.
const API = 'https://commercial.agriasystem.com/api/promo';
export const PROMO_VISIT_URL = `${API}/visita`;
export const PROMO_INTEREST_URL = `${API}/interesse`;

export const promoCode = () => new URLSearchParams(window.location.search).get('t')?.trim() || '';
