// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages では /<リポジトリ名>/ 配下に置かれるので、CI から BASE_PATH を渡す
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
