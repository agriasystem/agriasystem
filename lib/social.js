// Ultimi contenuti usciti sui social, per la sezione piccola della home. Il sistema
// che prepara reel e post scrive titolo, miniatura e orari di uscita nel ramo
// "vetrina" di questo repository: qui si legge quel file, senza chiamare i social,
// senza chiavi e senza cookie per chi visita. Se il file manca o non è valido la
// sezione semplicemente non compare.
const SOURCE = 'https://raw.githubusercontent.com/agriasystem/agriasystem/vetrina';
export const NETWORKS = ['linkedin', 'instagram', 'facebook'];
export const FILE = /^[a-z0-9-]{3,80}\.webp$/;
const HOSTS = { linkedin: 'www.linkedin.com', instagram: 'www.instagram.com', facebook: 'www.facebook.com' };
const KINDS = ['reel', 'post', 'carosello'];
const MAX_AGE = 21 * 24 * 60 * 60 * 1000; // profili fermi da tre settimane: meglio niente

export const thumbnail = (file) => fetch(`${SOURCE}/miniature/${file}`, { signal: AbortSignal.timeout(4000), next: { revalidate: 86400 } });

const read = async () => {
  const res = await fetch(`${SOURCE}/social.json`, { signal: AbortSignal.timeout(4000), next: { revalidate: 300 } });
  if (!res.ok) return [];
  const { voci } = await res.json();
  return Array.isArray(voci) ? voci : [];
};

const valid = (v) => v && typeof v.titolo === 'string' && v.titolo.length <= 90 && KINDS.includes(v.formato) && FILE.test(v.miniatura || '') && v.uscite;

// link al singolo contenuto, solo se porta davvero a quel social
const permalink = (network, url) => {
  try {
    const { protocol, hostname, href } = new URL(url);
    return protocol === 'https:' && hostname === HOSTS[network] ? href : null;
  } catch {
    return null;
  }
};

/** Un contenuto diverso per ogni social, il più recente ancora libero. */
export function pick(items, now) {
  const used = new Set();
  const list = NETWORKS.map((network) => {
    const [best] = items
      .filter(valid)
      .map((v) => ({ v, at: Date.parse(v.uscite[network]) }))
      .filter(({ v, at }) => at <= now && !used.has(v.miniatura))
      .sort((a, b) => b.at - a.at);
    if (!best) return null;
    used.add(best.v.miniatura);
    return { network, kind: best.v.formato, title: best.v.titolo, image: `/api/social/miniatura/${best.v.miniatura}`, at: new Date(best.at).toISOString(), href: permalink(network, best.v.link?.[network]) };
  });
  return list.every(Boolean) ? list : [];
}

export async function latest(now = Date.now()) {
  try {
    const list = pick(await read(), now);
    // nelle anteprime si vede anche quello che è solo programmato
    const fresh = now === Infinity || list.some((item) => now - Date.parse(item.at) < MAX_AGE);
    return fresh ? list : [];
  } catch {
    return [];
  }
}
