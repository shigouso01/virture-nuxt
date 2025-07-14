<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const items = computed<NavigationMenuItem[][]>(() => {
  return [
    [
      {
        icon: 'fluent-list-24-regular',
        onSelect: () => sidebarStore.setOpen(),
        class: sidebarStore.settings.position === 'sticky' ? 'xl:pointer-events-none' : '',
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
        slot: 'language',
        class: 'px-0 py-0',
      },
      {
        icon: 'i-fluent-settings-24-regular',
        slot: 'settings',
        class: 'px-0 py-0',
        as: 'a',
      },
      {
        icon: 'i-fluent-alert-24-regular',
      },
    ],
  ];
});

const sidebarStore = useSidebarStore();
</script>

<template>
  <header class="sticky top-0 z-20 pt-3 px-2 sm:px-6 bg-(--ui-bg)">
    <UCard
      class="shadow dark:bg-(--ui-bg-elevated)/50 w-full"
      :ui="{ body: 'px-3 py-1 sm:px-3 sm:py-1' }"
    >
      <UNavigationMenu
        :items="items"
        content-orientation="vertical"
        class="w-full"
      >
        <template #color>
          <ColorModeButton class="bg-transparent text-dimmed group-hover:text-highlighted hover:text-highlighted hover:bg-transparent p-0 " />
        </template>
        <template #language>
          <LocaleSelect :ui="{ base: 'text-dimmed group-hover:text-highlighted' }" />
        </template>
        <template #settings>
          <HeaderItemSettings
            :settings-sidebar="sidebarStore.settings"
            @change:positon-sidebar="(position) => sidebarStore.setPositionSidebar(position)"
          />
        </template>
      </UNavigationMenu>
    </UCard>
  </header>
</template>
