import type { PropertiesQuery, PropertiesResponse, Property, PropertiesPagination } from '../types/properties';
import type { Status } from '~/types/global';

export const usePropertiesStore = defineStore('properties', () => {
  const { $virtureAuthFetch } = useNuxtApp();

  const properties = ref<Property[]>([]);
  const filteredProperties = ref<Property[]>([]);
  const propertiesPagination = ref<PropertiesPagination>({
    total: 0,
    perPage: 10,
    cursor: '',
  });
  const status = ref<Status>('idle');
  const query = ref<PropertiesQuery>({});

  const getProperties = async () => {
    status.value = 'loading';
    try {
      const data = await $virtureAuthFetch<PropertiesResponse>('/propiedades/v1/find-all', { query: query.value });
      properties.value = data?.data ?? [];
      propertiesPagination.value = {
        total: data?.total ?? 0,
        perPage: data?.perPage ?? 10,
        cursor: data?.cursor ?? '',
      };
      status.value = 'success';
    }
    catch {
      status.value = 'error';
    }
  };

  const getPropertyById = async (id: string): Promise<Property | null> => {
    const data = await $virtureAuthFetch<Property | null>(`/propiedades/v1/find-one-by-id-private/${id}`);
    if (data) return data;
    return null;
  };

  return {
    status,
    query,
    getProperties,
    properties,
    filteredProperties,
    propertiesPagination,
    getPropertyById,
  };
});
