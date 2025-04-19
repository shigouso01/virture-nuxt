export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@nuxt/image',
    '@nuxt/ui',
    'nuxt-echarts',
  ],
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2024-11-01',
  echarts: {
    ssr: true,
    renderer: ['canvas', 'svg'],
    charts: ['BarChart', 'LineChart', 'PieChart'],
    components: ['DatasetComponent', 'GridComponent', 'TooltipComponent', 'ToolboxComponent'],
    features: ['LabelLayout', 'UniversalTransition'],
  },
  eslint: {
    config: {
      stylistic: {
        indent: 2,
        semi: true,
      },
    },
  },
  i18n: {
    vueI18n: '~/i18n.config.ts',
    lazy: true,
    strategy: 'no_prefix',
    locales: ['es', 'en'],
    defaultLocale: 'es',
    bundle: { optimizeTranslationDirective: false },
  },
  image: {
    provider: 'ipx',
  },
});
