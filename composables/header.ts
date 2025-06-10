import type { SettingsHeader } from '~/types/header';

export const useHeaderStore = defineStore('headerStore', () => {
  const settings = ref<SettingsHeader>({ position: 'sticky' });
  return {
    settings,
  };
});
