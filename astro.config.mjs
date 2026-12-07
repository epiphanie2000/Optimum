import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://optimum-graphic.com',
  trailingSlash: 'never',
  build: { format: 'file' },
});
