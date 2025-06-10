<template>
  <div class="flex grow justify-center h-full w-full min-h-screen">
    <main class="grid min-h-dvh grid-rows-[1fr] grid-cols-1 w-full">
      <GuestHeader />
      <slot />
    </main>
  </div>
</template>
