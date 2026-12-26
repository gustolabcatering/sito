// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITO PUBBLICO su https://www.gustolab.it (dal 21 dicembre 2026).
// Il dominio è impostato in GitHub → Settings → Pages → Custom domain (e in public/CNAME).
export default defineConfig({
  site: 'https://www.gustolab.it',
  base: '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (p) => !/\/preventivo\/$/.test(p) })],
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
