<script setup lang="ts">
import { ref, computed, h } from 'vue';
import type { TableColumn, TableRow } from '@nuxt/ui';

interface Property {
  id: string;
  name: string;
  type: string;
  price: string;
  location: string;
}

const UCheckbox = resolveComponent('UCheckbox');

const properties: Property[] = [
  { id: '1', name: 'Aldea Coba III', type: 'Renta', price: '$2,500,000', location: 'Calle 10 Nte Bis Gonzalo Guerrero 77720' },
  { id: '2', name: 'Villa del Sol', type: 'Venta', price: '$3,200,000', location: 'Av. Kukulkan, Tulum' },
  { id: '3', name: 'Residencial Zama', type: 'Renta', price: '$1,800,000', location: 'Zona Hotelera, Tulum' },
  { id: '4', name: 'Casa del Mar', type: 'Venta', price: '$5,500,000', location: 'Playa Paraíso' },
  { id: '5', name: 'Palmas Luxury', type: 'Renta', price: '$2,900,000', location: 'Calle 12 Sur, Playa del Carmen' },
];

const search = ref('');

const filteredProperties = computed(() =>
  properties.filter(property =>
    property.name.toLowerCase().includes(search.value.toLowerCase()),
  ),
);

const selectedIds = ref<string[]>([]);

function toggleCardSelection(id: string) {
  const index = selectedIds.value.indexOf(id);
  if (index === -1) {
    selectedIds.value.push(id);
  }
  else {
    selectedIds.value.splice(index, 1);
  }
}

const columns: TableColumn<Property>[] = [
  {
    id: 'select',
    header: ({ table }) =>
      h(UCheckbox, {
        'modelValue': table.getIsSomePageRowsSelected()
          ? 'indeterminate'
          : table.getIsAllPageRowsSelected(),
        'onUpdate:modelValue': (value: boolean | 'indeterminate') => {
          table.toggleAllPageRowsSelected(!!value);
          const ids = table.getRowModel().rows.map((row: TableRow<Property>) => row.original.id);
          selectedIds.value = value ? ids : [];
        },
        'aria-label': 'Seleccionar todas',
      }),
    cell: ({ row }) =>
      h(UCheckbox, {
        'modelValue': row.getIsSelected(),
        'onUpdate:modelValue': (value: boolean | 'indeterminate') => {
          row.toggleSelected(!!value);
          toggleCardSelection(row.original.id);
        },
        'aria-label': 'Seleccionar fila',
      }),
  },
  { accessorKey: 'name', header: 'Nombre propiedad' },
  { accessorKey: 'type', header: 'Tipo' },
  { accessorKey: 'price', header: 'Precio' },
  { accessorKey: 'location', header: 'Ubicación' },
];

const table = useTemplateRef('table');

function onSelect(row: TableRow<Property>) {
  row.toggleSelected(!row.getIsSelected());
  toggleCardSelection(row.original.id);
}

const columnPinning = ref({
  left: ['select'],
  right: [],
});
</script>

<template>
  <section class="py-6">
    <div class="mb-6">
      <UInput
        v-model="search"
        icon="i-lucide-search"
        variant="outline"
        class="w-52 h-8 xl:w-64 xl:h-10"
        placeholder="Buscar..."
      />
    </div>

    <UTable
      ref="table"
      v-model:column-pinning="columnPinning"
      :data="filteredProperties"
      :columns="columns"
      sticky
      class="hidden xl:flex flex-1 ring ring-(--ui-border) rounded-xl max-h-full"
      :ui="{
        th: 'text-nowrap text-xs',
        td: 'text-(--ui-text) [&:has([role=checkbox])]:pe-4 z-10',
        base: 'h-full',
      }"
      @select="onSelect"
    />

    <!-- Tarjetas para mobile: -->
    <div class="flex flex-col gap-4 xl:hidden">
      <div
        v-for="property in filteredProperties"
        :key="property.id"
        class="bg-white shadow-md rounded-lg p-4 border border-gray-200 cursor-pointer transition duration-150"
        :class="{ 'ring-2 ring-primary': selectedIds.includes(property.id) }"
        @click="toggleCardSelection(property.id)"
      >
        <UCheckbox
          class="mb-2"
          :model-value="selectedIds.includes(property.id)"
          aria-label="Seleccionar propiedad"
          @update:model-value.stop="() => toggleCardSelection(property.id)"
        />
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm font-medium text-gray-700">
            {{ property.name }}
          </p>
          <span class="text-xs text-gray-500">{{ property.type }}</span>
        </div>
        <p class="text-sm text-gray-600">
          Precio: <strong>{{ property.price }}</strong>
        </p>
        <p class="text-sm text-gray-600">
          Ubicación: <br>
          <span class="text-gray-500">{{ property.location }}</span>
        </p>
      </div>
    </div>

    <div class="px-4 py-3.5 text-sm text-muted">
      {{ selectedIds.length }} de {{ filteredProperties.length }} propiedades seleccionadas.
    </div>
  </section>
</template>
