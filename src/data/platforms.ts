/**
 * One entry per platform. `name` must match the `platform` field in listings.json.
 * The slug becomes the page address: /platforms/<slug>/
 */
export const PLATFORM_INFO: { name: string; slug: string; company: string; website: string }[] = [
  { name: 'Discord', slug: 'discord', company: 'Discord', website: 'https://discord.com/' },
  { name: 'ChatGPT', slug: 'chatgpt', company: 'OpenAI', website: 'https://chatgpt.com/' },
  { name: 'Claude', slug: 'claude', company: 'Anthropic', website: 'https://claude.com/' },
  { name: 'Muse', slug: 'muse', company: 'Meta', website: 'https://muse.ai/' },
  { name: 'Xbox', slug: 'xbox', company: 'Microsoft', website: 'https://www.xbox.com/en-US/' },
  { name: 'Minecraft', slug: 'minecraft', company: 'Microsoft / Mojang', website: 'https://www.minecraft.net/en-us' },
  { name: 'Nintendo', slug: 'nintendo', company: 'Nintendo', website: 'https://www.nintendo.com/us/' },
  { name: 'Roblox', slug: 'roblox', company: 'Roblox', website: 'https://www.roblox.com/' },
  { name: 'Instagram', slug: 'instagram', company: 'Meta', website: 'https://www.instagram.com/' },
  { name: 'Facebook', slug: 'facebook', company: 'Meta', website: 'https://www.facebook.com/' },
  { name: 'TikTok', slug: 'tiktok', company: 'TikTok', website: 'https://www.tiktok.com/' },
  { name: 'Imagine Island', slug: 'imagine-island', company: 'Magic Potion Games', website: 'https://imagineisland.game/' },
  { name: 'PlayStation', slug: 'playstation', company: 'Sony', website: 'https://www.playstation.com/en-us/' },
  { name: 'PBS KIDS Games', slug: 'pbs-kids-games', company: 'PBS KIDS', website: 'https://pbskids.org/' },
  { name: 'Netflix', slug: 'netflix', company: 'Netflix', website: 'https://www.netflix.com/' },
  { name: 'YouTube', slug: 'youtube', company: 'Google', website: 'https://www.youtube.com/' },
  { name: 'Reddit', slug: 'reddit', company: 'Reddit', website: 'https://www.reddit.com/' },
  { name: 'Snapchat', slug: 'snapchat', company: 'Snap', website: 'https://www.snapchat.com/' },
];
