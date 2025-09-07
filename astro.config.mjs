// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://fanom2813.github.io',
  base: '/comorosclovespice',
  output: 'static',
  i18n: {
    locales: ["fr", "en", "ar"],
    defaultLocale: "fr",
    routing: {
      prefixDefaultLocale: true
    },
    fallback: {
      ar: "fr",
      en: "fr"
    }
  },
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'fr',
        locales: {
          fr: 'fr-FR',
          en: 'en-US',
          ar: 'ar-KM'
        },
      },
    }), 
    icon()
  ]
});