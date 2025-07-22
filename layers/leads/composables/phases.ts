import type { OptionsRequest, Status } from '~/types/global';
import type { LeadPhase } from '../types/phases';

export const useLeadPhasesStore = defineStore('lead-phases', () => {
  const { $virtureApiAuthFetch } = useNuxtApp();

  const status = ref<Status>('idle');
  const phases = ref<LeadPhase[]>([]);
  const getPhases = async (options?: OptionsRequest) => {
    if ((phases.value.length > 0 && !options?.forceRequest) || status.value === 'loading') return phases.value;
    try {
      if (phases.value.length > 0) return;
      status.value = 'loading';
      const response = await $virtureApiAuthFetch<LeadPhase[]>('/phase');
      phases.value = response;
      status.value = 'success';
      return response;
    }
    catch {
      status.value = 'error';
    }
  };

  const findPhaseById = (id: string): LeadPhase | undefined => {
    return phases.value.find(phase => phase._id === id);
  };

  const findPhaseByName = (name: string | undefined): LeadPhase | undefined => {
    return phases.value.find(phase => phase.name === name);
  };

  return {
    phases,
    getPhases,
    status,
    findPhaseByName,
    findPhaseById,
  };
});
