<script setup lang="ts">
import type { BadgeProps, TableColumn } from '@nuxt/ui';
import { PropertyStatus } from '../types/properties';
import type { Property } from '../types/properties';

const { t } = useI18n();
const propertiesStore = usePropertiesStore();

const currentPage = ref(1);

const handlePageChange = (page: number) => {
  currentPage.value = page;
  propertiesStore.query.cursor = page > 1 ? propertiesStore.propertiesPagination.cursor : undefined;
  propertiesStore.getProperties();
};

const UButton = resolveComponent('UButton');
const UBadge = resolveComponent('UBadge');

const getStatusColor = (status: PropertyStatus): BadgeProps['color'] => {
  switch (status) {
    case PropertyStatus.Inactivo: return 'warning';
    case PropertyStatus.Activo: return 'success';
    default: return 'neutral';
  }
};

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
  }).format(price);
};

const columns = computed<TableColumn<Property>[]>(() => {
  return [
    {
      accessorKey: 'name',
      header: t('message.tables.headers.name'),
    },
    {
      accessorKey: 'type',
      header: t('message.tables.headers.type'),
      cell: ({ row }) => row.original.propertyType,
    },
    {
      accessorKey: 'price',
      header: t('message.tables.headers.price'),
      cell: ({ row }) => formatPrice(row.original.price),
    },
    {
      accessorKey: 'floor',
      header: t('message.tables.headers.floor'),
    },
    {
      accessorKey: 'squareMeters',
      header: t('message.tables.headers.square_meters'),
      cell: ({ row }) => `${row.original.land} m²`,
    },
    {
      accessorKey: 'pricePerSquareMeter',
      header: t('message.tables.headers.price_per_square_meter'),
      cell: ({ row }) => `${formatPrice(row.original.price / (row.original.land || 1))} m²`,
    },
    {
      accessorKey: 'status',
      header: t('message.tables.headers.status'),
      cell: ({ row }) => {
        return h(
          UBadge,
          {
            color: getStatusColor(row.original.status),
            label: row.original.status,
            size: 'sm',
          },
        );
      },
    },
    {
      id: 'actions',
      header: t('message.tables.headers.actions'),
      cell: () => {
        return h(
          'div',
          { class: 'flex gap-2' },
          [
            h(UButton, {
              icon: 'i-fluent-calculator-24-regular',
              size: 'sm',
              variant: 'soft',
            }),
            h(UButton, {
              icon: 'i-fluent-image-24-regular',
              size: 'sm',
              variant: 'soft',
            }),
          ],
        );
      },
    },
  ];
});
</script>

<template>
  <UTable
    :data="propertiesStore.properties"
    :columns="columns"
    :loading="propertiesStore.status === 'loading'"
    sticky
    class="ring ring-(--ui-border) rounded-xl grow-0"
    :ui="{
      tr: 'hover:bg-(--ui-bg-muted)',
      td: 'py-3 px-4 text-sm',
    }"
  >
    <template #loading>
      <div class="flex h-full items-center justify-center">
        <p>Cargando propiedades...</p>
      </div>
    </template>
    <template #empty>
      <div v-if="propertiesStore.status === 'error'">
        No se pudieron cargar las propiedades. Por favor, inténtalo de nuevo más tarde.
      </div>
      <div v-else-if="propertiesStore.status === 'success'">
        No se encontraron propiedades.
      </div>
    </template>
    <template #name-cell="{ row }">
      <div class=" flex gap-2 items-center">
        <UAvatar
          :src="row.original.imgUrl"
          :alt="row.original.name"
          icon="i-fluent-image-24-regular"
          size="2xl"
          class="shrink-0"
        />
        <p class="font-medium text-(--ui-text-highlighted)">
          {{ row.original.name }}
        </p>
      </div>
    </template>
  </UTable>

  <div class="flex justify-center mt-4">
    <UPagination
      v-model:page="currentPage"
      :total="propertiesStore.propertiesPagination.total"
      :items-per-page="propertiesStore.propertiesPagination.perPage"
      show-edges
      @update:page="handlePageChange"
    />
  </div>
</template>
