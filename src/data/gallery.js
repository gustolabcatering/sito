// Foto della Gallery. "home: true" = compare anche nel carosello in Home (le più rappresentative).
import { img, foto } from '../lib/site.js';
export const GALLERY = [
  { home: true, src: img('hero.webp'), t: 'Buffet con bottoncini, tramezzini e dolci', c: 'buffet', big: true },
  { src: img('tavolata.webp'), t: 'Tavolata per un evento', c: 'buffet' },
  { home: true, src: foto('rustici-mix-2'), t: 'Rustici mix', c: 'salato' },
  { src: foto('pizzette-miste-di-pasta-di-pizza-2'), t: 'Pizzette miste di pasta di pizza', c: 'salato' },
  { home: true, src: foto('lasagna-bianca-2'), t: 'Lasagna bianca', c: 'primi' },
  { home: true, src: foto('polpette-al-sugo-2'), t: 'Polpette al sugo', c: 'primi' },
  { home: true, src: foto('verdure-grigliate-2'), t: 'Verdure grigliate', c: 'primi' },
  { home: true, src: foto('ciambelline-bombette-2'), t: 'Ciambelline e bombette fritte', c: 'dolci', big: true },
  { home: true, src: foto('plumcake-ciambellone-2'), t: 'Plumcake e ciambellone', c: 'dolci' },
  { src: foto('tramezzini-mignon'), t: 'Tramezzini mignon', c: 'salato' },
  { src: foto('vol-au-vent-mix'), t: 'Vol-au-vent mix', c: 'salato' },
  { home: true, src: foto('torta'), t: 'Torta', c: 'dolci' },
  { src: foto('biscotti'), t: 'Biscotti', c: 'dolci' },
  { home: true, src: foto('millefoglie'), t: 'Millefoglie', c: 'dolci' },
  { src: foto('tiramisu'), t: 'Tiramisù', c: 'dolci' },
  { src: foto('cheesecake'), t: 'Cheesecake', c: 'dolci' },
  { home: true, src: foto('mini-suppli'), t: 'Mini supplì', c: 'salato' },
  { src: foto('nobile'), t: 'Bottoncino gourmet Nobile', c: 'salato' },
];
