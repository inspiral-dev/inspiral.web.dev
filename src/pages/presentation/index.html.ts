import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../../../artifacts/gtm-first-conversation/inspiral-board-slideshow/index.html', import.meta.url));

export function GET() {
  const page = readFileSync(source, 'utf8')
    .replace('src="vendor/hyperframes-player.global.js"', 'src="/presentation-assets/vendor/hyperframes-player.global.js"')
    .replace('src="vendor/hyperframes-slideshow.global.js"', 'src="/presentation-assets/vendor/hyperframes-slideshow.global.js"')
    .replace('src="composition/index.html"', 'src="/presentation-assets/composition/index.html"');
  return new Response(page, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
