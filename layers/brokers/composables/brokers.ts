import type { Broker, BrokersResponse } from '../types/brokers';
import type { OptionsRequest, Status } from '~/types/global';

export const useBrokersStore = defineStore('brokersStore', () => {
  const { $virtureApiAuthFetch } = useNuxtApp();

  const brokers = ref<Broker[]>([]);
  const status = ref<Status>('idle');
  const query = ref({
    search: '',
  });

  const getBrokers = async (options?: OptionsRequest) => {
    if ((brokers.value.length > 0 && !options?.forceRequest) || status.value === 'loading') return brokers.value;
    status.value = 'loading';
    try {
      const response = await $virtureApiAuthFetch<BrokersResponse>('/user?role=broker,admin,marketing');
      brokers.value = response.data;
      status.value = 'success';
      return brokers.value;
    }
    catch (error) {
      status.value = 'error';
      handleFetchError(error);
    }
  };

  const findBrokerById = (id: string | undefined): Broker | undefined => {
    return brokers.value.find(broker => broker._id === id);
  };

  const filteredBrokers = computed(() => {
    const searchTerm = query.value.search?.trim().toLowerCase();
    if (!searchTerm) return brokers.value;

    return brokers.value.filter((broker) => {
      const fields = [broker.name, broker.primaryEmail, broker.phone];
      return fields.some(field => field.toLowerCase().includes(searchTerm));
    });
  });

  return {
    brokers,
    filteredBrokers,
    query,
    getBrokers,
    status,
    findBrokerById,
  };
});
