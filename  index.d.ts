declare module '#app' {
  interface NuxtApp {
    $virtureFetch: typeof $fetch;
    $virtureAuthFetch: typeof $fetch;
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $virtureFetch: typeof $fetch;
    $virtureAuthFetch: typeof $fetch;
  }
}

export {};
