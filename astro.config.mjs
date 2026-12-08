import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  build: {
    inlineStylesheets: 'always',
  },
  image: {
    responsiveStyles: false,
  },
});
