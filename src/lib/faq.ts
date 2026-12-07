import type { FaqItem } from '../components/Faq.astro';
import type { Platform } from './types';

export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.link ? `${i.a} Source: ${i.link.label} (${i.link.url})` : i.a },
    })),
  };
}

function joinVersions(p: Platform, pick: (v: Platform['listings'][number]) => string): string {
  const values = p.listings.map(pick);
  if (values.every((v) => v === values[0])) return values[0];
  return p.listings.map((l) => `${l.version}: ${pick(l)}`).join('; ');
}

/** The same questions on every platform page, answered from that platform's rows. */
export function platformFaqs(p: Platform): FaqItem[] {
  const first = p.listings[0];
  const items: FaqItem[] = [
    {
      q: `Is ${p.name} safe for kids?`,
      a: `${first.whatParentsShouldKnow.split('. ')[0].replace(/\.$/, '')}. Each version of ${p.name} is rated on the four LAMP checks (Location, Access, Messaging, Parental controls); see the ratings below.`,
    },
    {
      q: `What age is ${p.name} for?`,
      a: joinVersions(p, (l) => l.ages),
    },
    {
      q: `How does ${p.name} check a child's age?`,
      a: first.proofOfAge.answer,
      link: first.proofOfAge.source,
    },
    {
      q: `Does ${p.name} have parental controls?`,
      a: `On our parental controls check, ${p.name} rates: ${joinVersions(p, (l) => l.checks.parentalControls)}.`,
    },
  ];
  if (p.listings.length > 1) {
    items.push({
      q: `Why does ${p.name} have more than one rating?`,
      a: `Each version is rated on its own because features and settings differ: ${p.listings.map((l) => l.version).join(', ')}.`,
    });
  }
  return items;
}
