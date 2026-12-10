import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute } from 'astro';

const files = ['cluster-list-light', 'cluster-detail', '02-claim', '03-path', '03-capability', 'selected-cluster-row', '05-workflow'] as const;

export function getStaticPaths() {
  return files.map((file) => ({ params: { file } }));
}

export const GET: APIRoute = ({ params }) => {
  if (!files.includes(params.file as (typeof files)[number])) return new Response(null, { status: 404 });
  const path = join(process.cwd(), 'private-assets', 'knowledge-discovery', `${params.file}.webp`);
  return new Response(readFileSync(path), {
    headers: {
      'Content-Type': 'image/webp',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
