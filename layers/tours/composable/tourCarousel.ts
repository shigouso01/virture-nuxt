import type Properties from '../types/properties';
import type { Status } from '~/types/global';

type PropertiesResponse = Properties[];

export const useProperties = defineStore('tours', () => {
  const { $virtureApiAuthFetch } = useNuxtApp();
  const propertie = ref<Properties[]>([]); // ref es...
  const status = ref<Status>('idle');

  const getCarousels = async () => {
    status.value = 'loading';
    try {
      const data = await $virtureApiAuthFetch<PropertiesResponse>('propiedades/v1/find-one-by-id-private/');
      propertie.value = data ?? [];
      status.value = 'success';
    }
    catch (error) {
      console.error('Error fetching properties:', error);
      status.value = 'error';
    }
  };
  return {
    status,
    getCarousels,
    propertie,
  };
});
