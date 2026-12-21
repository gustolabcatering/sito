# gustolab.it — sito di GustoLab Catering Homemade

Sito statico fatto con [Astro](https://astro.build), pubblicato su GitHub Pages.

- **Sito pubblico:** https://www.gustolab.it (dal 21 dicembre 2026; dominio impostato in Settings → Pages e in `public/CNAME`)
- I vecchi indirizzi di Google Sites portano alle pagine nuove (`redirects` in `astro.config.mjs`)
- **Preventivo:** resta su https://preventivi.gustolab.it (repository `preventivi`)

## Lavorare da VS Code

1. Installa [Node.js](https://nodejs.org) (versione LTS) e l'estensione **Astro** di VS Code.
2. Clona il repository e apri la cartella in VS Code.
3. Nel terminale: `npm install` (solo la prima volta).
4. `npm run dev` e apri l'indirizzo che compare (di solito http://localhost:4321/). Le modifiche si vedono subito.
5. Prima di iniziare fai sempre `git pull`: anche Claude lavora su questo repository.
6. Fai commit e push su `main`: il sito si ripubblica da solo in 1–2 minuti (scheda **Actions** su GitHub).

## Dove sono le cose

| Cosa | File |
|---|---|
| Contatti, P.IVA, link, categorie | `src/lib/site.js` |
| Prodotti, prezzi, allergeni, menu | `src/data/catalogo.json` (copia dal preventivo) |
| Testi dei menu buffet e menu delle feste | `src/data/menu-extra.js` |
| Recensioni | `src/data/recensioni.js` |
| Pagine per zona | `src/data/zone.js` |
| Colori, font, componenti base | `src/styles/global.css` |
| Pagine | `src/pages/` |
| Foto prodotti / immagini del sito | `public/foto/`, `public/img/` |

## Prodotti e prezzi: una sola fonte

Prodotti, prezzi, allergeni, menu e foto prodotti si gestiscono **solo nel preventivo** (repository `preventivi`: `sorgente/data.json` e `foto/`).
Il sito li prende da lì a ogni pubblicazione e controlla gli aggiornamenti ogni ora dalle 7 alle 23. Per vederli subito: scheda **Actions** → "Pubblica su GitHub Pages" → **Run workflow**.

La pagina `/preventivo/` del sito usa header e footer del sito; il contenuto viene da `sorgente/src.html` del preventivo (script `scripts/sync-dati.mjs`, che genera `src/generated/`): i pulsanti "Aggiungi al preventivo" del sito salvano i prodotti nel browser e il preventivo li ritrova nel carrello.

Non modificare a mano `src/data/catalogo.json`, `public/foto/` e `src/generated/`: vengono sovrascritti. Per averli aggiornati anche in locale: `npm run sync-dati -- ../preventivi`.

## Checklist per il lancio su www.gustolab.it

1. `astro.config.mjs`: `site: 'https://www.gustolab.it'` e `base: '/'`.
2. Aggiungi `public/CNAME` con `www.gustolab.it`.
3. `src/layouts/Base.astro`: `NOINDEX = false`.
4. `public/robots.txt`: togli `Disallow: /` e aggiungi la sitemap.
5. DNS: punta `www` a GitHub Pages (togliendo Google Sites) e attiva HTTPS nelle impostazioni Pages.
