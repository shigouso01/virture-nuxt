<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const items = computed<NavigationMenuItem[][]>(() => {
  return [
    [
      {
        slot: 'logo',
      },
    ],
    [
      {
        slot: 'color',
        as: 'div',
        class: 'group',
      },
      {
        slot: 'language',
        as: 'div',
      },
      {
        slot: 'login',
        as: 'div',
        class: 'hover:before:bg-transparent px-0 mr-1.5',
      },
      {
        slot: 'register',
        as: 'div',
        class: 'hover:before:bg-transparent px-0',
      },
    ],
  ];
});
</script>

<template>
  <header class="fixed w-full top-0 z-20 pt-3 px-2 sm:px-6 ">
    <div class="p-4 sm:p-6 px-3 py-1 sm:px-3 sm:py-1">
      <UNavigationMenu
        :items="items"
        class="w-full"
      >
        <template #color>
          <ColorModeButton class="bg-transparent text-(--ui-text) group-hover:text-(--ui-text-highlighted) hover:text-(--ui-text-highlighted) hover:bg-transparent p-0 " />
        </template>
        <template #language>
          <UButton
            icon="i-fluent-local-language-24-regular"
            class="p-0 text-(--ui-text) hover:text-(--ui-text-highlighted)"
            variant="link"
          />
        </template>
        <template #login>
          <UButton
            label="Inicia sesión"
            to="login"
            variant="ghost"
            size="xl"
            class="text-sm"
          />
        </template>
        <template #register>
          <UButton
            label="Registrate"
            size="xl"
            class="text-sm"
          />
        </template>
      </UNavigationMenu>
    </div>
  </header>
</template>
