// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'The Goose Store',
      link: [
        { rel: 'stylesheet', href: 'https://fonts.cdnfonts.com/css/futura-std-4' },
      ],
    },
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    'nuxt-purgecss',
    '@pinia/nuxt',
  ],

  tailwindcss: {
    // Options
  },

  googleFonts: {
    families: {
      Mulish: true,
      Borel: true,
    },
  },

  devServer: {
    port: 8000,
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
})
