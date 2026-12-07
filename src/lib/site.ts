export const SITE = {
  name: 'Is This Tech Safe For Kids',
  domain: 'isthistechsafeforkids.com',
  subtitle:
    "Helping parents and policymakers track the safety of kids' tech, from lawsuits, to policy, to a review framework. With independent watchdogs cited for an extra layer of review.",
  // TODO(Marie): confirm this statement before launch.
  independence: '[Independence and funding statement to confirm before launch.]',
  author: {
    // TODO(Marie): confirm how you want your name shown.
    name: 'Marie Shanley',
    shortName: 'Marie',
    url: 'https://mxiety.com',
  },
  organization: {
    '@type': 'Organization',
    name: 'Is This Tech Safe For Kids',
    url: 'https://isthistechsafeforkids.com',
    logo: 'https://isthistechsafeforkids.com/favicon.svg',
  },
} as const;
