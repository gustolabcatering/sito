// @ts-check
import { defineConfig } from 'astro/config';

// FASE DI PROVA: il sito è pubblicato su https://gustolabcatering.github.io/sito/
// Al lancio su gustolab.it: site -> 'https://www.gustolab.it', base -> '/',
// aggiungere public/CNAME e togliere il blocco noindex (vedi README).
export default defineConfig({
  site: 'https://gustolabcatering.github.io',
  base: '/sito',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
