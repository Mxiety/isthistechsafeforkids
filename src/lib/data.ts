import raw from '../data/listings.json';
import { PLATFORM_INFO } from '../data/platforms';
import { DETAILS } from '../data/details';
import { CHECK_LABELS } from './labels';
import {
  CHECK_KEYS,
  VERDICTS,
  type CheckKey,
  type CheckVerdict,
  type Listing,
  type Platform,
  type Verdict,
} from './types';

/**
 * Validates every row at build time, so a typo such as "Partialy meets"
 * or a missing field stops the build instead of reaching the live site.
 */
function validate(rows: unknown[]): Listing[] {
  return rows.map((row, i) => {
    const r = row as Record<string, any>;
    const where = `listings.json row ${i + 1} (${r.platform ?? '?'} / ${r.version ?? '?'})`;
    for (const field of ['platform', 'version', 'ages', 'whatParentsShouldKnow', 'reviewed']) {
      if (typeof r[field] !== 'string' || r[field].trim() === '') {
        throw new Error(`${where}: "${field}" is missing`);
      }
    }
    if (!VERDICTS.includes(r.verdict)) {
      throw new Error(`${where}: verdict "${r.verdict}" must be one of ${VERDICTS.join(', ')}`);
    }
    for (const key of CHECK_KEYS) {
      const allowed = CHECK_LABELS[key].map((l) => l.label);
      if (!allowed.includes(r.checks?.[key])) {
        throw new Error(`${where}: check "${key}" is "${r.checks?.[key]}"; use ${allowed.join(', ')}`);
      }
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.reviewed)) {
      throw new Error(`${where}: "reviewed" must look like 2026-12-06`);
    }
    if (typeof r.proofOfAge?.answer !== 'string') {
      throw new Error(`${where}: "proofOfAge.answer" is missing`);
    }
    const listing: Listing = {
      platform: r.platform,
      version: r.version,
      verdict: r.verdict as Verdict,
      ages: r.ages,
      proofOfAge: r.proofOfAge,
      whatParentsShouldKnow: r.whatParentsShouldKnow,
      checks: r.checks as Record<CheckKey, CheckVerdict>,
      reviewed: r.reviewed,
    };
    const detail = DETAILS[`${r.platform}|${r.version}`];
    if (detail) listing.detail = detail;
    return listing;
  });
}

export const LISTINGS: Listing[] = validate(raw as unknown[]);

export const PLATFORMS: Platform[] = PLATFORM_INFO.map((info) => {
  const listings = LISTINGS.filter((l) => l.platform === info.name);
  if (listings.length === 0) {
    throw new Error(`platforms.ts lists "${info.name}" but listings.json has no rows for it`);
  }
  return { ...info, listings };
});

for (const l of LISTINGS) {
  if (!PLATFORM_INFO.some((p) => p.name === l.platform)) {
    throw new Error(`listings.json has platform "${l.platform}" that is missing from platforms.ts`);
  }
}

export const CHECK_INFO: Record<CheckKey, { letter: string; name: string; group: string; question: string }> = {
  relationships: { letter: 'R', name: 'Relationships', group: 'Foundation (RGB)', question: 'Does this tech product naturally help build relationships?' },
  guidelines: { letter: 'G', name: 'Guidelines', group: 'Foundation (RGB)', question: 'Does the product have clear guidelines for youth?' },
  biases: { letter: 'B', name: 'Biases', group: 'Foundation (RGB)', question: 'How much does a recommendation algorithm decide what your child sees?' },
  location: { letter: 'L', name: 'Location', group: 'Guidelines (LAMP)', question: 'Does it share where your child is, and who can see it?' },
  access: { letter: 'A', name: 'Access', group: 'Guidelines (LAMP)', question: 'Who can find your child, and do accounts and settings go through a parent?' },
  messaging: { letter: 'M', name: 'Messaging', group: 'Guidelines (LAMP)', question: 'Who can message your child by default?' },
  parentalControls: { letter: 'P', name: 'Parental controls', group: 'Guidelines (LAMP)', question: 'How many of the Location, Access and Messaging settings can a parent control?' },
};

export function slugify(s: string): string {
  return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** The most recent review date across all listings, used site-wide. */
export const LAST_UPDATED: string = LISTINGS.map((l) => l.reviewed).sort().at(-1) ?? '';

export function formatDate(iso: string, style: 'long' | 'month' = 'long'): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return style === 'month'
    ? date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
    : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}
