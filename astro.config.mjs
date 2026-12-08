// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://isthistechsafeforkids.com',
  trailingSlash: 'always',
  // YouTube Kids is now a version on the YouTube page; old links still work.
  redirects: { '/platforms/youtube-kids/': '/platforms/youtube/#youtube-kids-app' },
  integrations: [sitemap()],
});
