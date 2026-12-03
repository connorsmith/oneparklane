// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://oneparklane.org',
  trailingSlash: 'ignore',
  // Keep source whitespace so inline links split across lines keep their surrounding spaces.
  compressHTML: false,
  integrations: [sitemap()],
});
