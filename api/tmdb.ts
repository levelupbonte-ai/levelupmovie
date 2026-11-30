// The catalogue (TMDB) through our server on Vercel: the key stays here (TMDB_API_KEY), never in the browser.
const ALLOWED = /^(movie|tv|search|trending|discover|genre|person|collection|configuration)(\/|$)/;

export default async function handler(req: any, res: any) {
  const key = (process.env.TMDB_API_KEY || '').trim();
  if (!key) return res.status(503).json({ error: 'catalogue_unavailable' });
  const path = String(req.query.path ?? '').replace(/^\/+/, '');
  if (!ALLOWED.test(path) || path.includes('..')) return res.status(404).json({ error: 'not_found' });
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(req.query ?? {})) {
    if (k !== 'api_key' && k !== 'path' && typeof v === 'string') params.set(k, v.slice(0, 200));
  }
  // TMDB gives two kinds of keys: the short "API key" (query) or the long "read access token" (Bearer).
  const bearer = key.startsWith('eyJ');
  if (!bearer) params.set('api_key', key);
  try {
    const r = await fetch(`https://api.themoviedb.org/3/${path}?${params}`, bearer ? { headers: { Authorization: `Bearer ${key}` } } : undefined);
    res.setHeader('Cache-Control', 'public, s-maxage=600, max-age=300');
    res.setHeader('Content-Type', 'application/json');
    return res.status(r.status).send(await r.text());
  } catch {
    return res.status(502).json({ error: 'catalogue_unreachable' });
  }
}
