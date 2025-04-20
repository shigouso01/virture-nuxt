<template>
  <div
    class="flex grow h-full w-full min-h-screen"
  >
    <BaseSidebar />
    <UContainer class="grid grid-cols-1 mt-4">
      <BaseHeader />
      <slot />
    </UContainer>
  </div>
</template>
