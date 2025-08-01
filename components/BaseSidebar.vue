<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const { t } = useI18n();

const items = ref<NavigationMenuItem[][]>([
  [
    {
      label: 'Páginas',
      type: 'label',
      value: 'pages',
    },
    {
      label: 'Dashboard',
      icon: 'i-fluent-data-area-24-regular',
      to: '/dashboard',
      value: 'dashboard',
    },
    {
      label: 'Recorridos',
      icon: 'subway:location-3',
      to: '/tours',
      value: 'tours',
    },
    {
      label: 'Leads',
      to: '/leads',
      icon: 'i-fluent-share-screen-person-overlay-24-regular',
      value: 'leads',
    },
    {
      label: 'Asesores',
      icon: 'i-fluent-people-team-toolbox-24-regular',
      to: '/brokers',
      value: 'brokers',
    },
    {
      label: 'Broker externo',
      icon: 'i-fluent-people-toolbox-16-regular',
      value: 'external_broker',
    },
    {
      label: t('message.navigation.assignment'),
      icon: 'i-fluent-apps-list-detail-24-regular',
      to: '/assignment',
      value: 'assignment',
    },
    {
      label: 'Desarrollos inmobiliarios',
      icon: 'i-fluent-building-multiple-24-regular',
      value: 'pages',
    },
    {
      label: 'Propiedades',
      icon: 'i-fluent-building-home-24-regular',
      to: '/properties',
      value: 'pages',
    },
    {
      label: 'Presentaciones',
      icon: 'i-fluent-share-screen-person-24-regular',
      value: 'pages',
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

const sidebarStore = useSidebarStore();
const position = computed(() => sidebarStore.settings.position);
const route = useRoute();
watch(route, () => {
  sidebarStore.setOpen(false);
});
</script>

<template>
  <div
    v-if="position === 'sticky'"
    class="hidden xl:flex h-screen sticky top-0 ring-0 p-4 bg-(--ui-bg)"
  >
    <UCard
      class="shadow max-w-[264px] bg-transparent dark:bg-(--ui-bg-elevated)/50"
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
  <USlideover
    v-model:open="sidebarStore.open"
    side="left"
    :ui="{ content: 'w-max' }"
    aria-describedby=""
    title="''"
    description="''"
  >
    <template #content>
      <UCard
        class="max-w-[264px] ring-0"
        :ui="{ body: 'h-full' }"
      >
        <aside class="h-full flex flex-col">
          <UNavigationMenu
            orientation="vertical"
            :items="items"
            :ui="{ list: 'flex flex-col gap-y-1.5', linkLabel: 'text-sm', link: 'min-h-11 cursor-pointer' }"
          />
          <UserMenu />
        </aside>
      </UCard>
    </template>
  </USlideover>
</template>
