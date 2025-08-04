export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public;
  const createOFetch = ({ baseURL, isAuth }: { baseURL: string; isAuth: boolean }) => {
    return $fetch.create({
      baseURL,
      async onRequest({ options }) {
        if (isAuth) {
          const currentUser = useCurrentUser();
          const auth = useAuth();
          const token = await currentUser.value?.getIdToken();
          options.headers.set('Authorization', token ? `Bearer ${token}` : '');
          options.headers.set('x-user-identifier', auth.user?._id ?? '');
          options.headers.set('x-workspace-identifier', auth.currentWorkspace?.idWorkspace ?? '');
        }
      },
    });
  };
  return {
    provide: {
      // sin auth, sin /api
      virtureFetch: createOFetch({ baseURL: config.baseURL, isAuth: false }),

      // con auth, sin /api
      virtureAuthFetch: createOFetch({ baseURL: config.baseURL, isAuth: true }),

      // sin auth, con /api
      virtureApiFetch: createOFetch({ baseURL: `${config.baseURL}/api`, isAuth: false }),

      // con auth, con /api
      virtureApiAuthFetch: createOFetch({ baseURL: `${config.baseURL}/api`, isAuth: true }),
    },
  };
});
