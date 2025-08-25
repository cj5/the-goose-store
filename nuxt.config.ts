// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'The Goose Store',
      meta: [
        { name: 'description', content: 'Purveyor of silliness', }
      ],
      link: [
        { rel: 'stylesheet', href: 'https://fonts.cdnfonts.com/css/futura-std-4' },
      ],
    },
  },

  modules: [
    '@nuxtjs/tailwindcss',
    'nuxt-purgecss',
    '@pinia/nuxt',
  ],

  tailwindcss: {
    // Options
  },

  devServer: {
    port: 8000,
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
})
