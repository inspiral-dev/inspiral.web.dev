import sharp from 'sharp';
import type { APIRoute } from 'astro';

type Preview = {
  file: string;
  source: string;
  width: number;
  quality?: number;
  crop?: { left: number; top: number; width: number; height: number };
};

// Match the existing Explorer frames in the original 3438px capture.
const previews: Preview[] = [
  { file: 'search-phone', source: 'inspiral-app-assets/knowledge-search', width: 805,
    crop: { left: 513, top: 159, width: 805, height: 613 } },
  { file: 'search-wide', source: 'inspiral-app-assets/knowledge-search', width: 1821,
    crop: { left: 505, top: 121, width: 1821, height: 1053 } },
  { file: 'inventory', source: 'meaning-story/inventory', width: 800 },
  { file: 'layers', source: 'organizational-memory/layers', width: 800 },
  { file: 'condition', source: 'knowledge-mcp-media/qualified-path-condition', width: 800 },
  { file: 'legal-phone', source: 'legal-matter-hero', width: 672, quality: 88 },
  { file: 'legal', source: 'legal-matter-hero', width: 800 },
  ...['overview-full', 'meaning', 'knowledge-discovery', 'contentstudio', 'knowledge-conversation'].map(name => ({
    file: 'inspiral-' + name + '-story', source: 'videos/inspiral-' + name + '-story-poster',
    // The library switches to the original poster at 740 CSS pixels.
    width: name === 'meaning' || name === 'knowledge-discovery' ? 740 : 800,
  })),
];

export function getStaticPaths() {
  return previews.map(preview => ({ params: { file: preview.file }, props: preview }));
}

export const GET: APIRoute = async ({ props }) => {
  const { source, width, crop, quality = 92 } = props as Preview;
  const image = sharp('public/' + source + '.webp');
  const output = crop
    ? image.extract(crop).webp({ lossless: true })
    : image.resize({ width, withoutEnlargement: true }).webp({ quality, effort: 6 });
  return new Response(new Uint8Array(await output.toBuffer()), {
    headers: { 'Content-Type': 'image/webp' },
  });
};
