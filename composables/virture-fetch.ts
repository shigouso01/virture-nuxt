export const useVirtureFetch = <T = unknown, _E = unknown>(
  url: string | (() => string),
  options: Record<string, unknown> = {},
) => {
  const { $virtureFetch } = useNuxtApp();

  return useFetch<T>(url, {
    ...options,
    $fetch: $virtureFetch,
  } as never);
};

export const useVirtureAuthFetch = <T = unknown, _E = unknown>(
  url: string | (() => string),
  options: Record<string, unknown> = {},
) => {
  const { $virtureAuthFetch } = useNuxtApp();

  return useFetch<T>(url, {
    ...options,
    $fetch: $virtureAuthFetch,
  } as never);
};

export const useVirtureApiFetch = <T = unknown, _E = unknown>(
  url: string | (() => string),
  options: Record<string, unknown> = {},
) => {
  const { $virtureApiFetch } = useNuxtApp();

  return useFetch<T>(url, {
    ...options,
    $fetch: $virtureApiFetch,
  } as never);
};

export const useVirtureApiAuthFetch = <T = unknown, _E = unknown>(
  url: string | (() => string),
  options: Record<string, unknown> = {},
) => {
  const { $virtureApiAuthFetch } = useNuxtApp();

  return useFetch<T>(url, {
    ...options,
    $fetch: $virtureApiAuthFetch,
  } as never);
};
