import type { Status } from '~/types/global';
import type Tour from '../types/tours';

type ToursResponse = Tour[];

export const useToursStore = defineStore('tours', () => {
  const { $virtureAuthFetch } = useNuxtApp();
  // state
  const tours = ref<Tour[]>([]);
  const status = ref<Status>('idle');

  // actions
  const getTours = async () => {
    status.value = 'loading';
    try {
      const data = await $virtureAuthFetch<ToursResponse>('/api/tours/get-all-tours');
      tours.value = data ?? [];
      status.value = 'success';
    }
    catch {
      status.value = 'error';
    }
  };

  // output
  return {
    status,
    getTours,
    tours,
  };
});
