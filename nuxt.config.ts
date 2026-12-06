export default defineNuxtConfig({
  app: {
    head: {
      title: "Base 64 Image Viewer",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "msapplication-TileColor", content: "#2d89ef" },
        { name: "theme-color", content: "#ffffff" },
      ],
    },
  },
  css: ["~/assets/main.css"],
  modules: ["@nuxt/ui", "@vueuse/nuxt", "@nuxtjs/sitemap", "nuxt-umami"],
  fonts: {
    families: [
      {
        provider: "google",
        name: "Fira Sans",
        weights: [400, 600, 800],
      },
    ],
  },
  icon: {
    // Bundle used icons into the client so they also work on static hosting (Render)
    clientBundle: { scan: true },
  },
  site: {
    url: "https://base64-viewer.alrico.dev",
  },
  nitro: {
    // Emit /encode.html instead of /encode/index.html so static hosts serve /encode
    prerender: { autoSubfolderIndex: false },
  },
  umami: {
    host: "https://stats.alrico.es",
    id: "7b46be40-d0ab-45b8-9889-d2b83d2be255",
    ignoreLocalhost: true,
  },
});
