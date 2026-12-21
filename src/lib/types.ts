/** The four rated LAMP checks. RGB is background for parents and is not rated. */
export const CHECK_KEYS = [
  'location',
  'access',
  'messaging',
  'parentalControls',
] as const;
export type CheckKey = (typeof CHECK_KEYS)[number];

/** Colour family for a label: good (green), mid (yellow), warn (orange), bad (red), info (blue), unknown (grey). */
export type Tone = 'good' | 'mid' | 'warn' | 'bad' | 'info' | 'unknown';

export interface CheckLabel {
  label: string;
  tone: Tone;
  meaning: string;
  /** 'shield': shield with a check (parent or adult in control). 'none': minus in a circle (feature not present). */
  icon?: 'shield' | 'none';
}

/** A check's value is one of its labels, written exactly as in the tracker. */
export type CheckVerdict = string;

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

export interface ListingLinks {
  /** Download or product page for this version. */
  product?: string;
  privacy?: string;
  /** Official page for setting up parental controls. */
  parentalControls?: string;
  /** Short note shown under the parental controls button. */
  controlsNote?: string;
  /** Shown instead of the button when there are no parental controls. */
  noControls?: string;
}

export interface Listing {
  platform: string;
  version: string;
  /** Optional fixed jump-link id, so shared links keep working if the version name changes. */
  anchor?: string;
  ages: string;
  proofOfAge: { answer: string; source?: SourceLink };
  whatParentsShouldKnow: string;
  checks: Record<CheckKey, CheckVerdict>;
  /** Set when a built-in AI can send messages (email, chat) on the user's behalf. Shown as a red alert on the Messaging check. */
  aiSendsMessages?: { note: string; source?: SourceLink };
  /** Extra line under the Messaging check, e.g. whether video comments are visible. */
  messagingNote?: { text: string; source?: SourceLink };
  /** Bold-labelled notes shown under the LAMP cards. */
  notes?: { label: string; text: string }[];
  /** Official links for this version. */
  links?: ListingLinks;
  /** ISO date (YYYY-MM-DD) of the last review */
  reviewed: string;
  detail?: Detail;
}

export interface Platform {
  slug: string;
  name: string;
  company: string;
  website: string;
  listings: Listing[];
}
