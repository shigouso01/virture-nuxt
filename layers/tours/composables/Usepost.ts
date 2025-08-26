import type Tour from '../types/tours';

type ToursResponse = Tour[];

export const UsePostProperty = defineStore('tours', () => {
  const { $virtureApiAuthFetch } = useNuxtApp();
});
