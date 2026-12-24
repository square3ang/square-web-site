export default defineNuxtConfig({
  compatibilityDate: '2026-12-24',
  devtools: { enabled: false },
  nitro: { prerender: { routes: ['/sns'] } },
  app: {
    head: { htmlAttrs: { lang: 'ko' } },
  },
})
