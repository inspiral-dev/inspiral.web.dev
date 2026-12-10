import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute } from 'astro';

const files = ['performance-elapsed', 'inbox-finding', 'cancelled-status'] as const;

export function getStaticPaths() {
  return files.map((file) => ({ params: { file } }));
}

export const GET: APIRoute = ({ params }) => {
  if (!files.includes(params.file as (typeof files)[number])) return new Response(null, { status: 404 });
  const path = join(process.cwd(), 'private-assets', 'shared-operations', `${params.file}.webp`);
  return new Response(readFileSync(path), {
    headers: {
      'Content-Type': 'image/webp',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
