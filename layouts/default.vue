<template>
  <div
    class="flex grow justify-center h-full w-full min-h-screen"
  >
    <BaseSidebar />
    <main class="grid min-h-dvh grid-rows-[auto_1fr] grid-cols-1 w-full">
      <BaseHeader />
      <UContainer class="pt-1 mt-2 flex flex-col">
        <slot />
      </UContainer>
    </main>
  </div>
</template>
