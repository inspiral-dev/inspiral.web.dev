import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { eligiblePages } from '../../data/publication';

const files = ['finding', 'finding-relationship-mobile', 'finding-claim-mobile', 'run', 'run-info', 'lineage', 'origins'] as const;

export function getStaticPaths() {
  return eligiblePages.some((page) => page.route === '/knowledge-discovery')
    ? files.map((file) => ({ params: { file } }))
    : [];
}

export const GET: APIRoute = ({ params }) => {
  if (!files.includes(params.file as (typeof files)[number])) return new Response(null, { status: 404 });
  const path = join(process.cwd(), 'private-assets', 'knowledge-discovery', `${params.file}.png`);
  return new Response(readFileSync(path), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
