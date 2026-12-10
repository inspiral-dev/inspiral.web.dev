import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { eligiblePages } from '../../data/publication';

const files = [
  'structural-validation',
  'semantic-validation',
  'meaning-run',
  'evidence-supported',
  'qualification-sufficient',
  'review-inbox',
] as const;

export function getStaticPaths() {
  return eligiblePages.some((page) => page.route === '/quality-control')
    ? files.map((file) => ({ params: { file } }))
    : [];
}

export const GET: APIRoute = ({ params }) => {
  if (!files.includes(params.file as (typeof files)[number])) return new Response(null, { status: 404 });
  const path = join(process.cwd(), 'private-assets', 'quality-control', `${params.file}.png`);
  return new Response(readFileSync(path), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
