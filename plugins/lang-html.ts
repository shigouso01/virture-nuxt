export default defineNuxtPlugin((nuxtApp) => {
  const i18n = nuxtApp.vueApp.config.globalProperties.$i18n;
  useHead({ htmlAttrs: { lang: i18n.locale } });
});
