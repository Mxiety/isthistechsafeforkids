export const VERDICTS = ['Safer choice', 'Use with caution', 'Not recommended'] as const;
export type Verdict = (typeof VERDICTS)[number];

export const CHECK_VERDICTS = ['Meets', 'Partially meets', 'Does not meet', 'Unknown'] as const;
export type CheckVerdict = (typeof CHECK_VERDICTS)[number];

export const CHECK_KEYS = [
  'location',
  'access',
  'messaging',
  'parentalControls',
  'relationships',
  'biases',
] as const;
export type CheckKey = (typeof CHECK_KEYS)[number];

export interface SourceLink {
  label: string;
  url: string;
}

export interface Claim {
  title: string;
  text: string;
  source: SourceLink;
}

export interface Case {
  name: string;
  status: string;
  date: string;
}

export interface Detail {
  platformSays: Claim[];
  reviewersFound: Claim[];
  lawsuits: Case[];
}

export interface Listing {
  platform: string;
  version: string;
  verdict: Verdict;
  ages: string;
  proofOfAge: { answer: string; source?: SourceLink };
  whatParentsShouldKnow: string;
  checks: Record<CheckKey, CheckVerdict>;
  /** ISO date (YYYY-MM-DD) of the last review */
  reviewed: string;
  detail?: Detail;
}

export interface Platform {
  slug: string;
  name: string;
  company: string;
  listings: Listing[];
}
