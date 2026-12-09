import type { Detail } from '../lib/types';

/**
 * "Both sides" detail per listing, keyed as "<platform>|<version>".
 * Listings without an entry show a note that sources are in the tracker.
 */
export const DETAILS: Record<string, Detail> = {
  'Instagram|Teen Accounts (13-17)': {
    platformSays: [
      {
        title: 'Teen Accounts by default',
        text: 'Teens under 18 get private accounts, sleep mode and time reminders; children under 16 need a parent to loosen settings.',
        source: { label: 'Meta: Instagram Teen Accounts and 13+ content', url: 'https://about.fb.com/news/2026/04/instagram-expands-teen-accounts-inspired-by-13-content-ratings/' },
      },
      {
        title: '13+ content setting',
        text: 'Content guided by PG-13 style ratings, global on Instagram, Facebook and Messenger since June 2026.',
        source: { label: 'Meta: 13+ content settings expanding globally', url: 'https://about.fb.com/news/2026/06/new-13-plus-content-settings-for-teen-accounts-expanding-globally-on-instagram-facebook-messenger/' },
      },
      {
        title: 'Age prediction',
        text: 'Suspected teens go into Teen Accounts even if they list an adult birthday.',
        source: { label: 'ABC News: Instagram PG-13 content standards', url: 'https://abcnews.com/GMA/Family/instagram-announces-new-pg-13-content-standards-teen/story?id=126488165' },
      },
      {
        title: 'Settlement changes (US)',
        text: 'A default 2-hour daily limit, a midnight to 6am block, hidden like counts, a non-personalized feed option and an independent auditor.',
        source: { label: 'California Attorney General: Meta settlement', url: 'https://oag.ca.gov/news/press-releases/attorney-general-bonta-secures-transformative-17-billion-settlement-meta' },
      },
    ],
    reviewersFound: [
      {
        title: '66% of teen features failed',
        text: 'NYU Cybersafety Research Center and Heat Initiative audit, June 2026. Meta called the report fundamentally flawed.',
        source: { label: 'NYU: Many child safety features on social apps don\'t work', url: 'https://engineering.nyu.edu/news/many-child-safety-features-social-apps-dont-work-report-finds' },
      },
      {
        title: 'Search steered toward eating-disorder terms',
        text: 'Autocomplete suggested misspellings that skirt filters to a teen test account.',
        source: { label: 'Scripps News: Child safety features aren\'t working', url: 'https://www.abc15.com/science-and-tech/more-than-half-of-social-media-child-safety-features-arent-working-per-report' },
      },
      {
        title: 'Only 8 of 47 tools fully worked',
        text: 'Earlier test by Arturo Béjar, Fairplay and Molly Rose Foundation, Sept 2025.',
        source: { label: 'Fairplay: Teen Accounts, Broken Promises', url: 'https://fairplayforkids.org/pf/teenaccountsbrokenpromises/' },
      },
      {
        title: 'Jury: Meta misled the public on child safety',
        text: 'New Mexico verdict, Mar 2026, followed by a $567M public nuisance order.',
        source: { label: 'New Mexico DOJ: Verdict against Meta', url: 'https://nmdoj.gov/press-release/new-mexico-department-of-justice-wins-landmark-verdict-against-meta/' },
      },
    ],
    lawsuits: [
      { name: 'New Mexico Attorney General v. Meta', status: 'Jury verdict, $375M; $567M abatement ordered; Meta appealing', date: 'Mar 24 and Aug 6, 2026' },
      { name: 'K.G.M. v. Meta and YouTube (Los Angeles)', status: 'Jury found both negligent, $6M; Meta appealed', date: 'Mar 25, 2026' },
      { name: '52 attorneys general (incl. California, New Jersey)', status: 'Settled; consent judgment with product changes', date: 'Aug 26, 2026' },
      { name: 'Florida Attorney General v. Meta', status: 'Ongoing', date: 'Unknown' },
      { name: 'Federal MDL 3047 (families and school districts)', status: 'Ongoing', date: 'Ongoing' },
    ],
  },
};
