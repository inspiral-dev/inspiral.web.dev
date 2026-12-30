import { timingSafeEqual } from 'node:crypto';
import { get } from 'node:https';

const origin = 'https://inspiral.dev';

function request(path) {
  // Use a standalone HTTPS request to measure the public CDN response.
  return new Promise((resolve, reject) => {
    get(origin + path, {
      signal: AbortSignal.timeout(8000),
      headers: { 'User-Agent': 'Inspiral-Cache-Warmer/1.0' },
    }, response => {
      let bytes = 0;
      response.on('error', reject);
      response.on('data', chunk => { bytes += chunk.length; });
      response.on('end', () => {
        if (response.statusCode !== 200 || !bytes) return reject(new Error('Unexpected response'));
        // Nested requests include the caller's ingress, e.g. pdx1:sin1::request-id.
        const route = (response.headers['x-vercel-id'] || '').split('::')[0];
        const regions = route.split(':').filter(Boolean);
        resolve({
          edge: regions.at(-1) || 'unknown',
          regions,
          cache: response.headers['x-vercel-cache'] || 'unknown',
        });
      });
    }).on('error', reject);
  });
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const token = process.env.SIN1_WARM_TOKEN;
  const expected = Buffer.from(`Bearer ${token}`);
  const supplied = Buffer.from(req.headers.authorization || '');
  if (!token || req.method !== 'POST' || supplied.length !== expected.length ||
      !timingSafeEqual(supplied, expected)) return res.status(403).end();

  const { sha, paths } = req.body ?? {};
  if (!sha || sha !== process.env.VERCEL_GIT_COMMIT_SHA) return res.status(409).end();
  if (!Array.isArray(paths) || !paths.length || paths.length > 200 ||
      !paths.every(p => typeof p === 'string' && /^\/[a-zA-Z0-9_./-]*$/.test(p) &&
        !p.includes('..') && !p.startsWith('//') && !p.startsWith('/api/'))) {
    return res.status(400).end();
  }

  // Only request fixed-origin public paths. Verify the cache after any initial miss.
  const queue = [...new Set(paths)];
  const results = [];
  async function worker() {
    while (queue.length) {
      const path = queue.shift();
      try {
        const first = await request(path);
        const final = first.cache === 'HIT' ? first : await request(path);
        results.push({ path, initial: first.cache, ...final });
      } catch {
        results.push({ path, cache: 'ERROR' });
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  const hits = results.filter(r => r.edge === 'sin1' && r.cache === 'HIT').length;
  return res.status(hits === results.length ? 200 : 503).json({
    region: process.env.VERCEL_REGION, hits, results,
  });
}
