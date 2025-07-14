import type { Broker, BrokerCreateRequest, BrokerCreateResponse, BrokerResponse } from '../types/broker';
import type { Status } from '~/types/global';

export const useBrokerStore = defineStore('broker', () => {
  const { $virtureApiAuthFetch } = useNuxtApp();
  const broker = ref<Broker>();

  const status = ref<Status>('idle');

  const getBrokerById = async (brokerId: string) => {
    status.value = 'loading';
    try {
      const response = await $virtureApiAuthFetch<BrokerResponse>(`/user/${brokerId}`);
      status.value = 'success';
      broker.value = response;
      return response;
    }
    catch (error) {
      status.value = 'error';
      handleFetchError(error);
    }
  };

  const createBroker = async (request: BrokerCreateRequest) => {
    status.value = 'loading';
    const data = brokerStateCreateToData(request);
    const form = new FormData();
    if (!request.avatarFile) form.append('logo', '');
    else form.append('logo', request.avatarFile);

    form.append('data', JSON.stringify(data));
    try {
      const response = await $virtureApiAuthFetch<BrokerCreateResponse>('/user', {
        method: 'POST',
        body: form,
      });
      status.value = 'success';
      broker.value = response;
      return response;
    }
    catch (error) {
      status.value = 'error';
      handleFetchError(error);
    }
  };
  return {
    getBrokerById,
    broker,
    status,
    createBroker,
  };
});
