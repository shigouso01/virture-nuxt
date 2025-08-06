import type Tour from '../types/tours';
import { useToursStore } from './tours';
import type { Property } from '~/layers/properties/types/properties';
import type { Status } from '~/types/global';

type PropertyDataDetail = Tour['propertiesData'][0] & {
  property: Property;
};

interface TourDetail extends Omit<Tour, 'propertiesData'> {
  propertiesData: PropertyDataDetail[];
}

export const useTourDetail = (id: string) => {
  const { getTourById } = useToursStore();
  const tour = ref<TourDetail | null>(null);
  const status = ref<Status>('idle');

  onMounted(async () => {
    status.value = 'loading';
    tour.value = await getTourById(id) as unknown as TourDetail;
    status.value = 'success';
    // propertyStatus.value = tour.value.propertiesData.map((item) => ({
  });

  return {
    tour,
    status,
  };
};
