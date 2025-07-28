// plugins/vue-google-maps.js
import VueGoogleMaps from '@fawmi/vue-google-maps';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(VueGoogleMaps, {
    load: {
      key: 'AIzaSyAZc19pVgEeYD6r1XWCvZVVMjoAEsxNtkc',
      libraries: 'places', // Puedes agregar más librerías si necesitas
    },
  });
});
