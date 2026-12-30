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
  { file: 'review-phone', source: 'contentstudio-media/v5/210', width: 800, quality: 96 },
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
  const { file, source, width, crop, quality = 92 } = props as Preview;
  const image = sharp('public/' + source + '.webp');
  if (file === 'review-phone') {
    // Keep the original coordinate system for the two mobile Review layers.
    // Encode only their visible pixels, with a small bleed for fractional edges.
    const regions = [[36, 32, 300, 115], [385, 182, 171, 106]];
    const rects = regions.map(([x, y, w, h]) =>
      `<rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 4}"/>`
    ).join('');
    const mask = `<svg width="800" height="465" viewBox="0 0 600 348.75">${rects}</svg>`;
    image.composite([{ input: Buffer.from(mask), blend: 'dest-in' }]);
  }
  const output = crop
    ? image.extract(crop).webp({ lossless: true })
    : image.resize({ width, withoutEnlargement: true }).webp({ quality, effort: 6 });
  return new Response(new Uint8Array(await output.toBuffer()), {
    headers: { 'Content-Type': 'image/webp' },
  });
};
