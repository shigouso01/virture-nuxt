import type { PositionSidebar, SettingsSidebar } from '~/types/sidebar';

export const useSidebarStore = defineStore('sidebarStore', () => {
  const position = useCookie<PositionSidebar | null>('positionSidebar');
  const settings = ref<SettingsSidebar>({ position: position.value ?? 'sticky' });
  const open = ref<boolean>(false);
  const setOpen = (newValue = !open.value) => {
    open.value = newValue;
  };
  const setPositionSidebar = (newPosition: PositionSidebar) => {
    position.value = newPosition;
    settings.value.position = newPosition;
  };
  return {
    settings,
    setPositionSidebar,
    open,
    setOpen,
  };
});
