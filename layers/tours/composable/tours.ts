import type Tour from '../types/tours';
import type { Status } from '~/types/global';

type ToursResponse = Tour[];

export const useToursStore = defineStore('tours', () => {
  const { $virtureApiAuthFetch } = useNuxtApp();
  // state
  const tours = ref<Tour[]>([]);
  const status = ref<Status>('idle');
  // actions
  const getTours = async () => {
    status.value = 'loading';
    try {
      const data = await $virtureApiAuthFetch<ToursResponse>('tours/get-all-tours');
      tours.value = data ?? [];
      status.value = 'success';
    }
    catch {
      status.value = 'error';
    }
  };

  const getTourById = async (id: string) => {
    const { getPropertyById } = usePropertiesStore();
    const data = await $virtureApiAuthFetch<Tour>(`tours/get-tour/${id}`);

    if (!data) return null;
    const propertiesData = await Promise.all(data.propertiesData.map(async (propertyData) => { // saca todos las propiedades con all
      const property = await getPropertyById(propertyData.propertyId);
      return {
        ...propertyData, // carga los datos y los agrega en un solo objeto
        property,
      };
    }));

    return { ...data, propertiesData };
  };

  // output
  return {
    status,
    getTours,
    getTourById,
    tours,
  };
});
