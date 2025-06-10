export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public;
  const createOFetch = ({ baseURL, isAuth }: { baseURL: string; isAuth: boolean }) => {
    return $fetch.create({
      baseURL,
      async onRequest({ options }) {
        if (isAuth) {
          const currentUser = useCurrentUser();
          const token = await currentUser.value?.getIdToken();
          options.headers.set('Authorization', token ? `Bearer ${token}` : '');
        }
      },
    });
  };
  return {
    provide: {
      // ofetech + baseurl
      virtureFetch: createOFetch({ baseURL: config.baseURL, isAuth: false }),
      // ofetech + baseurl + token
      virtureAuthFetch: createOFetch({ baseURL: config.baseURL, isAuth: true }),
    },
  };
});
