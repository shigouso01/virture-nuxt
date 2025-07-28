<script setup lang="ts">
import type { DropdownMenuItem, TableColumn, TableRow } from '@nuxt/ui';

import type { Broker } from '../types/brokers';

const brokersStore = useBrokersStore();
brokersStore.getBrokers();

const { t } = useI18n();

const UButton = resolveComponent('UButton');
const UDropdownMenu = resolveComponent('UDropdownMenu');

interface Emits {
  (e: 'click:editBroker' | 'click:detailBroker' | 'click:deleteBroker', id: string): void;
}

const emit = defineEmits<Emits>();

const columns = computed<TableColumn<Broker>[]>(() => {
  return [
    {
      accessorKey: 'name',
      header: t('message.tables.headers.name'),
    },
    {
      accessorKey: 'phone',
      header: t('message.tables.headers.phone'),
      cell: ({ row }) => row.original.phone,
    },
    {
      accessorKey: 'workspaces',
      header: t('message.tables.headers.project'),
      cell: ({ row }) => row.original.workspaces,
    },
    {
      accessorKey: 'leadCount',
      header: t('message.tables.headers.prospects'),
    },
    {
      id: 'rol',
      header: t('message.tables.headers.role'),
      cell: () => 'Admin',
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        return h(
          'div',
          { class: 'text-right' },
          h(
            UDropdownMenu,
            {
              'content': {
                align: 'end',
              },
              'items': getRowItems(row),
              'aria-label': 'Actions dropdown',
              'size': 'lg',
              'ui': {
                content: 'w-56',
              },
            },
            () =>
              h(UButton, {
                'icon': 'i-lucide-ellipsis-vertical',
                'color': 'neutral',
                'variant': 'ghost',
                'class': 'ml-auto',
                'aria-label': 'Actions dropdown',
              }),
          ),
        );
      },
    },
  ];
});

function getRowItems(row: TableRow<Broker>): DropdownMenuItem[] {
  return [
    {
      type: 'label',
      label: t('message.labels.actions'),
    },
    {
      label: t('message.buttons.details'),
      onSelect: () => emit('click:detailBroker', row.original._id),
    },
    {
      label: t('message.buttons.reset_password'),
    },
    {
      label: t('message.buttons.edit'),
      onSelect: () => emit('click:editBroker', row.original._id),
    },
    {
      type: 'separator',
    },
    {
      label: t('message.buttons.delete'),
      color: 'error',
      onSelect: () => emit('click:deleteBroker', row.original._id),
    },
  ];
}
const value = ref(50);
</script>

<template>
  <UTable
    :data="brokersStore.filteredBrokers"
    :columns="columns"
    :loading="brokersStore.status === 'loading'"
    sticky
    class="ring ring-(--ui-border) rounded-xl grow-0"
    :ui="{
      tr: 'hover:bg-(--ui-bg-muted)',
      td: 'py-3 px-4 text-sm',
    }"
  >
    <template #loading>
      <div class="flex h-full items-center justify-center">
        <p>Cargando ...</p>
      </div>
    </template>
    <template #name-cell="{ row }">
      <div class="flex items-center gap-3">
        <UAvatar
          :src="row.original.avatar"
          :alt="row.original.name"
          :ui="{ fallback: 'text-sm' }"
          size="2xl"
        />
        <div>
          <p class="font-medium text-(--ui-text-highlighted)">
            {{ row.original.name }}
          </p>
          <p>{{ row.original.currentWorkspaceEmail }}</p>
        </div>
      </div>
    </template>
    <template #progress-cell>
      <UProgress
        v-model="value"
        color="primary"
        status
      />
    </template>
  </UTable>
</template>
