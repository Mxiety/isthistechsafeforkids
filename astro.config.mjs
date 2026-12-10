// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** After the build, outside links that lack a target (from Markdown copy) open in a new tab. */
/** @type {import('astro').AstroIntegration} */
const externalLinksNewTab = {
  name: 'external-links-new-tab',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
      for (const f of files) {
        const path = join(root, f);
        const html = await readFile(path, 'utf8');
        const out = html.replace(/<a (?![^>]*\btarget=)([^>]*\bhref="https?:\/\/[^"]*"[^>]*)>/g, '<a $1 target="_blank" rel="noopener noreferrer">');
        if (out !== html) await writeFile(path, out);
      }
    },
  },
};

export default defineConfig({
  site: 'https://isthistechsafeforkids.com',
  trailingSlash: 'always',
  // YouTube Kids is now a version on the YouTube page; old links still work.
  redirects: { '/platforms/youtube-kids/': '/platforms/youtube/#youtube-kids-app' },
  integrations: [sitemap(), externalLinksNewTab],
});
