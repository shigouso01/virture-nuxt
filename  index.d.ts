declare module '#app' {
  interface NuxtApp {
    $virtureFetch: typeof $fetch;
    $virtureAuthFetch: typeof $fetch;
    $virtureApiFetch: typeof $fetch;
    $virtureApiAuthFetch: typeof $fetch;
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $virtureFetch: typeof $fetch;
    $virtureAuthFetch: typeof $fetch;
    $virtureApiFetch: typeof $fetch;
    $virtureApiAuthFetch: typeof $fetch;
  }
}

export {};
