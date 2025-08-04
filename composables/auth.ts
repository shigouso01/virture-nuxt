import { signInWithEmailAndPassword } from 'firebase/auth';
import type { DataUserResponse, User, Workspace } from '~/types/auth';
import type { Status } from '~/types/global';

export const useAuth = defineStore('auth', () => {
  const { $virtureApiAuthFetch } = useNuxtApp();
  const permissionsStore = usePermissionsStore();
  const auth = useFirebaseAuth();
  const token = ref<string>();
  const status = ref<Status>('idle');
  const user = useCookie<User | undefined>('user', { default: () => undefined });
  const currentWorkspace = useCookie<Workspace | undefined>('current-workspace', { default: () => undefined });

  const login = async (request: { username: string; password: string }) => {
    status.value = 'idle';
    if (!auth) return;
    try {
      status.value = 'loading';
      await signInWithEmailAndPassword(auth, request.username, request.password);
      token.value = await auth.currentUser?.getIdToken();
      await getDataUser(auth.currentUser?.email ?? '');
      await permissionsStore.getPermissionsUser();
      status.value = 'success';
      await navigateTo('/');
    }
    catch (error) {
      status.value = 'error';
      logout();
      throw error;
    }
  };

  const getDataUser = async (email: string) => {
    const response = await $virtureApiAuthFetch<DataUserResponse>(`/user/data/${email}`);
    if (!currentWorkspace.value) currentWorkspace.value = response.workspaces[0];
    user.value = response;
    return response;
  };

  const logout = async () => {
    await auth?.signOut();
    await navigateTo('/login');
  };
  return {
    login,
    token,
    user,
    logout,
    workspaces: computed(() => user.value?.workspaces ?? []),
    currentWorkspace,
  };
});
