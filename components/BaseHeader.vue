<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const items = computed<NavigationMenuItem[][]>(() => {
  return [
    [
      {
        icon: 'fluent-list-24-regular',
      },
    ],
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
        icon: 'i-fluent-local-language-24-regular',
      },
      {
        icon: 'i-fluent-alert-24-regular',
      },
    ],
  ];
});
</script>

<template>
  <header>
    <UCard
      class="shadow bg-transparent dark:bg-(--ui-bg-elevated)/50 w-full mb-3"
      :ui="{ body: 'sm:p-4' }"
    >
      <UNavigationMenu
        :items="items"
        class="w-full"
      >
        <template #color>
          <ColorModeButton class="bg-transparent text-(--ui-text-dimmed) group-hover:text-(--ui-text-highlighted) hover:text-(--ui-text-highlighted) hover:bg-transparent p-0 " />
        </template>
      </UNavigationMenu>
    </UCard>
  </header>
</template>
