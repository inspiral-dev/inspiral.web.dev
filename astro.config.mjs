// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const manifestPath = fileURLToPath(new URL('./src/data/publication.json', import.meta.url));
const publication = JSON.parse(readFileSync(manifestPath, 'utf8'));
const mode = process.env.SITE_MODE ?? (process.argv.includes('dev') ? 'review' : 'production');
const isProductionEligible = (page) =>
  page.implemented &&
  page.publicationRequested &&
  page.published &&
  page.claimsReviewed &&
  page.clearancesReviewed &&
  typeof page.reviewedContentDigest === 'string' && page.reviewedContentDigest.length > 0 &&
  Array.isArray(page.claimEvidenceRevisions) &&
  Array.isArray(page.clearanceRevisions) &&
  typeof page.reviewer === 'string' && page.reviewer.length > 0 &&
  typeof page.reviewedAt === 'string' && page.reviewedAt.length > 0;
const eligiblePages = publication.pages.filter((page) =>
  mode === 'review' ? page.implemented && page.preview : isProductionEligible(page),
);
const eligibleRoutes = new Set(eligiblePages.map((page) => page.route));

if (mode !== 'review' && !eligibleRoutes.has('/')) {
  throw new Error('Production build blocked: Home has no current publication and clearance approval. Use `pnpm build:review` for private review output.');
}

const eligibleRouteAudit = {
  name: 'inspiral-eligible-route-audit',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const outputDir = fileURLToPath(dir);
      const htmlFiles = [];
      const collectHtml = (directory) => {
        for (const entry of readdirSync(directory, { withFileTypes: true })) {
          const entryPath = join(directory, entry.name);
          if (entry.isDirectory()) collectHtml(entryPath);
          else if (entry.isFile() && entry.name.endsWith('.html')) htmlFiles.push(entryPath);
        }
      };
      collectHtml(outputDir);

      const emittedRoutes = htmlFiles.map((htmlFile) => {
        const outputPath = relative(outputDir, htmlFile).split(sep).join('/');
        if (outputPath === 'index.html') return '/';
        if (outputPath.endsWith('/index.html')) return `/${outputPath.slice(0, -'/index.html'.length)}`;
        return `/${outputPath.slice(0, -'.html'.length)}`;
      });
      const excludedRoutes = emittedRoutes.filter((route) => !eligibleRoutes.has(route));
      const missingRoutes = [...eligibleRoutes].filter((route) => !emittedRoutes.includes(route));
      const privateMarkers = ['"claimsReviewed"', '"clearancesReviewed"', '"reviewedContentDigest"', '"claimEvidenceRevisions"', '"clearanceRevisions"'];
      const leakedMarkers = htmlFiles.flatMap((htmlFile) => {
        const content = readFileSync(htmlFile, 'utf8');
        return privateMarkers.filter((marker) => content.includes(marker)).map((marker) => `${relative(outputDir, htmlFile)}: ${marker}`);
      });
      if (excludedRoutes.length || missingRoutes.length || leakedMarkers.length) {
        throw new Error(`Generated output audit failed. Excluded routes emitted: ${excludedRoutes.join(', ') || 'none'}. Eligible routes missing: ${missingRoutes.join(', ') || 'none'}. Private editorial markers emitted: ${leakedMarkers.join(', ') || 'none'}.`);
      }
      logger.info(`Verified ${emittedRoutes.length} generated page route(s) and private-marker exclusion against the ${mode} publication manifest.`);
    },
  },
};

export default defineConfig({ output: 'static', integrations: [eligibleRouteAudit] });
