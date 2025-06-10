import { signInWithEmailAndPassword } from 'firebase/auth';
import type { DataUserResponse, User } from '~/types/auth';
import type { Status } from '~/types/global';

export const useAuth = defineStore('auth', () => {
  const { $virtureAuthFetch } = useNuxtApp();
  const auth = useFirebaseAuth();
  const token = ref<string>();
  const status = ref<Status>('idle');
  const user = ref<User>();

  const login = async (request: { username: string; password: string }) => {
    status.value = 'idle';
    if (!auth) return;
    try {
      status.value = 'loading';
      await signInWithEmailAndPassword(auth, request.username, request.password);
      token.value = await auth.currentUser?.getIdToken();
      await getPermissionsUser();
      await getDataUser(auth.currentUser?.email ?? '');
      status.value = 'success';
      await navigateTo('/');
    }
    catch (error) {
      status.value = 'error';
      logout();
      throw error;
    }
  };

  const getPermissionsUser = async () => {
    return await $virtureAuthFetch('/permission');
  };
  const getDataUser = async (email: string) => {
    const response = await $virtureAuthFetch<DataUserResponse>(`/user/data/${email}`);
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
  };
});
