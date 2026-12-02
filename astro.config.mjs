// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dépôt de site utilisateur « SateaMall.github.io » : pas de `base`.
// Si le site est publié sous un autre nom de dépôt, il faudra ajouter `base`.
export default defineConfig({
  site: 'https://sateamall.github.io',
  output: 'static',
  devToolbar: { enabled: false },
  // Un seul petit fichier CSS : on l'intègre à la page pour éviter une requête bloquante.
  build: {
    inlineStylesheets: 'always',
  },

  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'fr',
        locales: {
          fr: 'fr',
          en: 'en',
        },
      },
    }),
  ],

  // Polices auto-hébergées (aucune requête vers un service tiers).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-display',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'],
            weight: '100 900',
            stretch: '62% 125%',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Source Serif 4',
      cssVariable: '--font-text',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2'],
            weight: '200 900',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],
});
