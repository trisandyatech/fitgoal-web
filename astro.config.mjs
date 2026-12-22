import { defineConfig } from 'astro/config';

// Static output for GitHub Pages. Custom domain comes from public/CNAME.
export default defineConfig({
  site: 'https://www.fitgoal.app',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
