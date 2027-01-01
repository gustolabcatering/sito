// @ts-check
import { ATTIVA } from './src/data/formine.js';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';

// Astro mette "noindex" nelle pagine di rimando: lo togliamo, così Google legge solo "la pagina si è spostata qui"
// (rimando immediato + canonical) e passa alle pagine nuove il valore dei vecchi indirizzi. (Simone, 28/12/2026)
const rimandiSenzaNoindex = {
  name: 'rimandi-senza-noindex',
  hooks: {
    'astro:build:done': async (/** @type {{ dir: URL }} */ { dir }) => {
      for (const f of await readdir(dir, { recursive: true })) {
        if (!f.endsWith('.html')) continue;
        const file = new URL(f.split(/[\\/]/).map(encodeURIComponent).join('/'), dir), html = await readFile(file, 'utf8');
        if (html.includes('http-equiv="refresh"')) await writeFile(file, html.replace('<meta name="robots" content="noindex">', ''));
      }
    },
  },
};

// SITO PUBBLICO su https://www.gustolab.it (dal 21 dicembre 2026).
// Il dominio è impostato in GitHub → Settings → Pages → Custom domain (e in public/CNAME).
export default defineConfig({
  prefetch: true, // solo i link con data-astro-prefetch (icona del preventivo): la pagina si apre subito
  site: 'https://www.gustolab.it',
  base: '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (p) => !(ATTIVA ? /\/preventivo\/$/ : /\/(preventivo|formine)\/$/).test(p) }), rimandiSenzaNoindex],
  // Vecchi indirizzi del sito su Google Sites → pagine nuove (chi ha i vecchi link o li trova su Google non vede un errore)
  redirects: {
    '/home-page': '/',
    '/preventivo-online': '/preventivo/',
    '/servizi/eventi': '/servizi/',
    '/servizi/consegna-a-domicilio': '/servizi/',
    '/le-nostre-specialità': '/specialita/',
    '/le-nostre-specialità/specialità-bottoncini-gourmet': '/bottoncini-gourmet/',
    '/le-nostre-specialità/specialità-salate': '/specialita/salato/',
    '/le-nostre-specialità/specialità-dolci': '/specialita/dolci/',
    '/le-nostre-specialità/specialità-primi-piatti': '/specialita/primi-piatti/',
    '/le-nostre-specialità/specialità-secondi-piatti': '/specialita/secondi-piatti/',
    '/le-nostre-specialità/specialità-contorni': '/specialita/contorni/',
    '/le-nostre-specialità/specialità-vegetariane': '/specialita/',
    '/le-nostre-specialità/specialità-festive': '/listino-prezzi/#feste',
    '/menu': '/menu-buffet/',
    '/menu/classico': '/menu-buffet/buffet-classico/',
    '/menu/salato': '/menu-buffet/buffet-salato/',
    '/menu/apericena': '/menu-buffet/apericena/',
    '/menu/capodanno': '/menu-buffet/capodanno/',
    '/promozioni': '/menu-buffet/',
    // link per Instagram: senza # e con un indirizzo che il telefono non ha in memoria
    '/componi': '/?da=instagram#componi',
  },
});
