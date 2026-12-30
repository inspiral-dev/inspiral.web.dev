import { appendFileSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';

const { SIN1_WARM_TOKEN, GITHUB_SHA, WARM_PATHS, GITHUB_STEP_SUMMARY } = process.env;
const paths = JSON.parse(WARM_PATHS);
if (!SIN1_WARM_TOKEN || !GITHUB_SHA || !paths.length) throw new Error('Missing warmer configuration');

// Allow the production alias to catch up with Vercel's commit status.
for (let attempt = 1; attempt <= 3; attempt++) {
  const response = await fetch('https://inspiral.dev/api/warm-singapore', {
    method: 'POST',
    redirect: 'error',
    headers: { Authorization: `Bearer ${SIN1_WARM_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ sha: GITHUB_SHA, paths }),
    signal: AbortSignal.timeout(65000),
  });
  const data = await response.json().catch(() => ({}));
  const results = data.results ?? [];
  console.log('Observed routes and cache states', [...new Set(results.map(r =>
    [r.regions?.join('::') || r.edge, r.cache].join(' ')))]);
  const hits = new Set(results.filter(r => r.edge === 'sin1' && r.cache === 'HIT').map(r => r.path));
  const missing = paths.filter(path => !hits.has(path));
  const misses = results.filter(r => r.initial === 'MISS').length;
  const summary = `Singapore verification: ${hits.size}/${paths.length} sin1 HIT, ${misses} initial misses`;
  console.log(summary, 'HTTP', response.status, 'region', data.region);
  if (response.ok && data.region === 'sin1' && !missing.length) {
    appendFileSync(GITHUB_STEP_SUMMARY, summary + '\n');
    break;
  }
  console.error('Unverified paths', missing.slice(0, 10));
  if (attempt === 3 || response.status === 403) throw new Error('Singapore cache verification failed');
  await wait(10000);
}
