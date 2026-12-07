import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://graphic.opti-grp.com',
  trailingSlash: 'never',
  build: { format: 'file' },
});
