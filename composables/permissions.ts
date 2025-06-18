import type { Permissions, PermissionsResponse, Role } from '~/types/permissions';

export const usePermissionsStore = defineStore('permissions', () => {
  const { $virtureAuthFetch } = useNuxtApp();
  const permissions = ref<Permissions>();
  const role = ref<Role>();
  const getPermissionsUser = async () => {
    const response = await $virtureAuthFetch<PermissionsResponse>('/permission');
    permissions.value = response.permissions;
    role.value = response.roles;
    return response;
  };

  return {
    getPermissionsUser,
  };
});
