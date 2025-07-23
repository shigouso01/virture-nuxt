import svgLoader from 'vite-svg-loader';

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@nuxt/image',
    '@nuxt/ui',
    'nuxt-echarts',
    'nuxt-vuefire',
  ],
  ssr: false,
  devtools: { enabled: true },
  app: {
    head: {
      charset: 'utf-8',
      titleTemplate: `${process.env.NUXT_PUBLIC_APP_NAME} | %s`,
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover',
        },
        {
          name: 'description',
          content: process.env.NUXT_PUBLIC_APP_DESCRIPTION,
        },
      ],
    },
  },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      firabaseCredentials: process.env.VITE_FIREBASE_CREDENTIALS,
      baseURL: process.env.BASE_URL,
    },
  },
  compatibilityDate: '2024-11-01',
  vite: {
    plugins: [svgLoader()],
  },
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
    strategy: 'no_prefix',
    defaultLocale: 'es',
    bundle: { optimizeTranslationDirective: false },
    locales: [
      { code: 'en', language: 'en-US', file: 'en.json', name: 'English' },
      { code: 'es', language: 'es-ES', file: 'es.json', name: 'Spanish' },
    ],
  },
  image: {
    provider: 'ipx',
  },
  vuefire: {
    auth: {
      enabled: true,
      sessionCookie: false,
    },
    config: {
      apiKey: 'AIzaSyAeMoRhqeRekwUVsQzBYNJtlaImeO8Pby8',
      authDomain: 'virture-196d6.firebaseapp.com',
      projectId: 'virture-196d6',
      storageBucket: 'virture-196d6.appspot.com',
      messagingSenderId: '268790464327',
      appId: '1:268790464327:web:a6c5d9eefe549a69019662',
    },
  },
});
