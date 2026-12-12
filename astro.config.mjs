// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  redirects: {
    // The globe moved to the section's landing page.
    '/photography/globe': '/photography',
  },
});
