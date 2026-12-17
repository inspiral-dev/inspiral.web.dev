import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const source = resolve(root, 'artifacts/gtm-first-conversation/inspiral-board-slideshow');
const destination = resolve(root, 'public/presentation-assets');
const files = [
  'vendor/hyperframes-player.global.js',
  'vendor/hyperframes-slideshow.global.js',
  'composition/index.html',
  'composition/vendor/gsap.min.js',
  'composition/assets/content-studio-cluster-source.png',
  'composition/assets/content-studio-create-asset-v2.png',
  'composition/assets/content-studio-demo-poster.jpg',
  'composition/assets/content-studio-demo-v2.mp4',
  'composition/assets/dm-sans-latin.woff2',
  'composition/assets/hero-master.svg',
  'composition/assets/inspiral-logo.svg',
  'composition/assets/inspiral-knowledge-chatgpt-demo-10s.mp4',
  'composition/assets/inspiral-knowledge-chatgpt-demo-poster.jpg',
  'composition/assets/knowledge-discovery-only.svg',
  'composition/assets/knowledge-evidence-frame.png',
  'composition/assets/knowledge-question-response-frame.png',
  'composition/assets/live-demo.js',
  'composition/assets/newsreader-latin-600.woff2',
  'composition/assets/organizational-memory-master.svg',
];

rmSync(destination, { recursive: true, force: true });
for (const file of files) {
  const target = resolve(destination, file);
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(resolve(source, file), target);
}
console.log(`Published presentation at ${destination}`);
