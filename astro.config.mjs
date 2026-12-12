import { defineConfig } from 'astro/config';

// SITE i BASE_PATH ustawia workflow publikacji (.github/workflows/deploy.yml).
// Lokalnie strona działa pod "/".
export default defineConfig({
  site: process.env.SITE || 'https://wiktortusznio.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
