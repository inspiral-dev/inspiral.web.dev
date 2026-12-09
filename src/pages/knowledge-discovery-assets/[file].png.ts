import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { eligiblePages } from '../../data/publication';

const files = ['cluster-list', 'cluster-list-light', 'cluster-detail', 'cluster-detail-path', '02-claim', '03-path', '03-capability', 'selected-cluster-row', '05-workflow'] as const;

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
