/**
 * One entry per platform. `name` must match the `platform` field in listings.json.
 * The slug becomes the page address: /platforms/<slug>/
 */
export const PLATFORM_INFO: { name: string; slug: string; company: string }[] = [
  { name: 'Discord', slug: 'discord', company: 'Discord' },
  { name: 'ChatGPT', slug: 'chatgpt', company: 'OpenAI' },
  { name: 'Claude', slug: 'claude', company: 'Anthropic' },
  { name: 'Xbox', slug: 'xbox', company: 'Microsoft' },
  { name: 'Minecraft', slug: 'minecraft', company: 'Microsoft / Mojang' },
  { name: 'Nintendo', slug: 'nintendo', company: 'Nintendo' },
  { name: 'Roblox', slug: 'roblox', company: 'Roblox' },
  { name: 'Instagram', slug: 'instagram', company: 'Meta' },
  { name: 'Facebook', slug: 'facebook', company: 'Meta' },
  { name: 'TikTok', slug: 'tiktok', company: 'TikTok' },
  { name: 'Imagine Island', slug: 'imagine-island', company: 'Magic Potion Games' },
  { name: 'PlayStation', slug: 'playstation', company: 'Sony' },
  { name: 'PBS KIDS Games', slug: 'pbs-kids-games', company: 'PBS KIDS' },
  { name: 'Netflix', slug: 'netflix', company: 'Netflix' },
  { name: 'YouTube', slug: 'youtube', company: 'Google' },
  { name: 'YouTube Kids', slug: 'youtube-kids', company: 'Google' },
];
