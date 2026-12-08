/** Build-time publication manifest. Private preview is separate from publication approval. */
import manifest from './publication.json';

export const publication = {
  ...manifest,
  mode: import.meta.env.MODE === 'production' ? 'production' : 'review',
} as const;

export const eligiblePages = publication.pages.filter((page) =>
  publication.mode === 'review'
    ? page.implemented && page.preview
    : page.implemented &&
      page.publicationRequested &&
      page.published &&
      page.claimsReviewed &&
      page.clearancesReviewed &&
      Boolean(page.reviewedContentDigest) &&
      Array.isArray(page.claimEvidenceRevisions) &&
      Array.isArray(page.clearanceRevisions) &&
      Boolean(page.reviewer) &&
      Boolean(page.reviewedAt),
);

