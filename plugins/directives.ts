import validateInput from '~/directives/validate-input';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('validate-input', validateInput);
});
