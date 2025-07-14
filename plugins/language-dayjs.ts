import dayjs from 'dayjs';
import 'dayjs/locale/es';
import 'dayjs/locale/en';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

export default defineNuxtPlugin((nuxtApp) => {
  const i18n = nuxtApp.vueApp.config.globalProperties.$i18n;
  dayjs.locale(i18n.locale);

  watch(() => i18n.locale, () => {
    console.log('newlocale', i18n.locale);
    dayjs.locale(i18n.locale);
    useHead({ htmlAttrs: { lang: i18n.locale } });
  });

  return {
    provide: {
      dayjs,
    },
  };
});
