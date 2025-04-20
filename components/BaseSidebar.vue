<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const items = ref<NavigationMenuItem[][]>([
  [
    {
      label: 'Páginas',
      type: 'label',
    },
    {
      label: 'Dashboard',
      icon: 'i-fluent-data-area-24-regular',
      to: '/dashboard',
    },
    {
      label: 'Leads',
      icon: 'i-fluent-share-screen-person-overlay-24-regular',
    },
    {
      label: 'Asesores',
      icon: 'i-fluent-people-team-toolbox-24-regular',
    },
    {
      label: 'Broker externo',
      icon: 'i-fluent-people-toolbox-16-regular',
    },
    {
      label: 'Asignación',
      icon: 'i-fluent-apps-list-detail-24-regular',
    },
    {
      label: 'Desarrollos inmobiliarios',
      icon: 'i-fluent-building-multiple-24-regular',
    },
    {
      label: 'Propiedades',
      icon: 'i-fluent-building-home-24-regular',
    },
    {
      label: 'Presentaciones',
      icon: 'i-fluent-share-screen-person-24-regular',
    },
  ],
  [
    {
      label: 'Reportes',
      icon: 'fluent-document-data-24-regular',
    },
    {
      label: 'Publicaciones',
      icon: 'fluent-document-edit-24-regular',
    },
    {
      label: 'Recordatorios',
      icon: 'fluent-calendar-24-regular',
      badge: { label: '+16', variant: 'solid', color: 'primary' },
    },
  ],
]);
</script>

<template>
  <div
    class="hidden xl:flex h-screen sticky top-0 ring-0 p-4"
  >
    <UCard
      class="shadow max-w-64 bg-transparent dark:bg-(--ui-bg-elevated)/50"
      :ui="{ body: 'h-full' }"
    >
      <aside class="h-full flex flex-col overflow-y-auto">
        <UNavigationMenu
          orientation="vertical"
          :items="items"
          :ui="{ list: 'flex flex-col gap-y-1.5', linkLabel: 'text-sm', link: 'min-h-11 cursor-pointer' }"
        />
        <UserMenu />
      </aside>
    </UCard>
  </div>
</template>
