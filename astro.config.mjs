// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.priyaality.com',
  // Keep the same URLs as the old site: /work/, /notes/1-year/, …
  build: { format: 'directory' },
  trailingSlash: 'ignore',
});
