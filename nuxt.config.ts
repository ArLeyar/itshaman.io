// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  ssr: true,

  app: {
    baseURL: '/itshaman.io/',
    buildAssetsDir: 'assets',
    head: {
      title: 'itshaman.io',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'itshaman.io - Minimalistic digital experience' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/itshaman.io/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/itshaman.io/favicon.ico' }
      ]
    }
  }
})
