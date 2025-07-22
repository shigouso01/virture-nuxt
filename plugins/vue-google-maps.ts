// plugins/vue-google-maps.js
import VueGoogleMaps from '@fawmi/vue-google-maps';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(VueGoogleMaps, {
    load: {
      key: 'AIzaSyDUSq_xD7NEtZaAqGdwhwdv7MUrOL4OWds',
      libraries: 'places', // Puedes agregar más librerías si necesitas
    },
  });
});
