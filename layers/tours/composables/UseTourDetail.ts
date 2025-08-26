import type Tour from '../types/tours';
import { useToursStore } from './tours';
import type { Property } from '~/layers/properties/types/properties';
import type { Status } from '~/types/global';

type PropertyDataDetail = Tour['propertiesData'][0] & { // esta estructura es para utilizar la propiedad de "Property"
  property: Property;
};

interface TourDetail extends Omit<Tour, 'propertiesData'> { // aqui se declaran las variables gracias a interface que se pueden reutilizar
  propertiesData: PropertyDataDetail[];
}

export const useTourDetail = (id: string) => {
  const { getTourById } = useToursStore();
  const tour = ref<TourDetail | null>(null);
  const status = ref<Status>('idle');

  onMounted(async () => {
    status.value = 'loading';
    const data = await getTourById(id) as Tour;
    tour.value = {
      ...data,
      propertiesData: data.propertiesData as PropertyDataDetail[],
    };
    status.value = 'success';
  });

  return {
    tour,
    status,
  };
};
