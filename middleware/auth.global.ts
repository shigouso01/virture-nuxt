interface AuthMeta {
  unauthenticatedOnly?: boolean;
  navigateAuthenticatedTo?: string;
}

export default defineNuxtRouteMiddleware(async (to) => {
  const user = await getCurrentUser();
  const authMeta = to.meta.auth as AuthMeta | boolean;

  if (typeof authMeta === 'object' && authMeta.unauthenticatedOnly && user) {
    if (to.path !== (authMeta.navigateAuthenticatedTo || '/')) {
      return navigateTo(authMeta.navigateAuthenticatedTo || '/');
    }
  }

  const requiresAuth = authMeta !== false;
  if (requiresAuth && !user) {
    if (to.path !== '/login') {
      return navigateTo('/login');
    }
  }
});
