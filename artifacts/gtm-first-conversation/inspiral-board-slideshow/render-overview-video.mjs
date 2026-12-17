// Capture the approved slideshow as a linear viewing copy. The slideshow
// itself remains the editable, interactive source of truth.
import { chromium } from 'playwright';
import { mkdir, link, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { performance } from 'node:perf_hooks';

const url = process.env.INSPIRAL_PRESENTATION_URL ?? 'http://localhost:4321/presentation/index.html?mode=audience';
const output = process.env.INSPIRAL_FRAMES_DIR ?? '/tmp/inspiral-overview-frames';
const fps = 15;
const slides = [
  { seconds: 6, animated: false },
  { seconds: 7, animated: true },
  { seconds: 8, animated: true },
  { seconds: 8, animated: false },
  { seconds: 8, animated: true },
  { seconds: 8, animated: true },
  { seconds: 8, animated: false },
  { seconds: 18, animated: true },
  { seconds: 47, animated: true },
  { seconds: 11, animated: false },
  { seconds: 10, animated: false },
  { seconds: 8, animated: false },
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
page.on('pageerror', error => console.error('pageerror:', error.message));
await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => !!document.querySelector('hyperframes-slideshow')?.controller, { timeout: 30000 });
await page.addStyleTag({ content: '[data-hf-chrome], .landscape-toggle, astro-dev-toolbar { display: none !important; }' });

let frame = 0;
for (let slide = 0; slide < slides.length; slide++) {
  const { seconds, animated } = slides[slide];
  await page.evaluate(index => document.querySelector('hyperframes-slideshow').controller.goToSlide(index), slide);
  if (slide === 7) {
    // The interactive deck intentionally replays this demo. The linear film
    // shows one complete pass, including its three timed holds.
    const composition = page.frames().find(frame => frame.url().includes('/composition/index.html'));
    await composition.locator('#knowledge-demo-video').waitFor();
    await composition.evaluate(() => {
      document.querySelector('#knowledge-demo-video').addEventListener('ended', event => {
        event.stopImmediatePropagation();
      }, { capture: true });
    });
  }
  if (!animated) await page.waitForTimeout(350);
  const count = Math.round(seconds * fps);
  const first = join(output, `frame-${String(frame).padStart(6, '0')}.jpg`);
  const start = performance.now();
  for (let index = 0; index < count; index++) {
    const path = join(output, `frame-${String(frame++).padStart(6, '0')}.jpg`);
    if (!animated && index > 0) await link(first, path);
    else await page.screenshot({ path, type: 'jpeg', quality: 86 });
    const remaining = start + (index + 1) * 1000 / fps - performance.now();
    if (remaining > 0) await page.waitForTimeout(remaining);
  }
  console.log(`Captured slide ${slide + 1}/${slides.length}: ${seconds}s (${frame} frames total)`);
}
await browser.close();
console.log(`Captured ${frame} frames at ${fps} fps in ${output}`);
