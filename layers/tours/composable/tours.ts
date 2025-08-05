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
  // output
  return {
    status,
    getTours,
    tours,
  };
});
