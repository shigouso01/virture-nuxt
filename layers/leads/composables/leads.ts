import type { Lead, LeadsQuery, LeadsResponse } from '../types/leads';
import type { Status } from '~/types/global';

export const useLeadsStore = defineStore('leads', () => {
  const { $virtureApiAuthFetch } = useNuxtApp();

  const leads = ref<Lead[]>([]);
  const query = ref<LeadsQuery>({ page: 1, limit: 10 });
  const total = ref<number>(0);

  const status = ref<Status>('idle');

  const getLeads = async () => {
    try {
      status.value = 'loading';
      const response = await $virtureApiAuthFetch<LeadsResponse>('/lead', { query: query.value });
      leads.value = response.data;
      total.value = response.total;
      status.value = 'success';
    }
    catch {
      status.value = 'error';
    }
  };

  return {
    leads,
    query,
    getLeads,
    total,
    status,
  };
});
