<script setup lang="ts">
import type { TableColumn, TableRow } from '@nuxt/ui';
import type { Lead } from '../types/lead';

const UCheckbox = resolveComponent('UCheckbox');

interface Props {
  leads: Lead[];
}

defineProps<Props>();

const columns: TableColumn<Lead>[] = [
  {
    id: 'select',
    header: ({ table }) => h(UCheckbox, {
      'modelValue': table.getIsSomePageRowsSelected() ? 'indeterminate' : table.getIsAllPageRowsSelected(),
      'onUpdate:modelValue': (value: boolean | 'indeterminate') => table.toggleAllPageRowsSelected(!!value),
      'aria-label': 'Select all',
    }),
    cell: ({ row }) => h(UCheckbox, {
      'modelValue': row.getIsSelected(),
      'onUpdate:modelValue': (value: boolean | 'indeterminate') => row.toggleSelected(!!value),
      'aria-label': 'Select row',
    }),
  },
  {
    id: 'action',
  },
  {
    accessorKey: 'name',
    header: 'Nombre',
  },
  {
    accessorKey: 'phone',
    header: 'Teléfono',
  },
  {
    accessorKey: 'email',
    header: 'Correo',
  },
  {
    accessorKey: 'interestedIn',
    header: 'Llegó por',
  },
  {
    accessorKey: 'budget',
    header: 'Presupuesto',
  },
  {
    accessorKey: 'source',
    header: '¿Cómo nos encontró?',
  },
  {
    accessorKey: 'assigned',
    header: 'Asignado a',
  },
  {
    accessorKey: 'phase',
    header: 'Estatus',
  },
  {
    accessorKey: 'postponed.date_at',
    header: 'Siguiente acción',
  },
  {
    accessorKey: 'reviewed.date_at',
    header: 'Tags',
  },
  {
    accessorKey: 'external_broker',
    header: 'Brk xtrn',
  },
  {
    accessorKey: 'language',
    header: 'Idioma',
  },
];

function itsImmediate(created: Date, reviewed: Date) {
  const createdAt = dateDayjs(created);
  const reviewedAt = dateDayjs(reviewed);
  return reviewedAt.diff(createdAt, 'minute') <= 5;
}

const table = useTemplateRef('table');
function onSelect(row: TableRow<Lead>) {
  row.toggleSelected(!row.getIsSelected());
}
const columnPinning = ref({
  left: ['select'],
  right: [],
});

const openModalLead = ref(false);
</script>

<template>
  <section>
    <UTable
      ref="table"
      v-model:column-pinning="columnPinning"
      :data="leads"
      :columns="columns"
      sticky
      class="flex-1 ring ring-(--ui-border) rounded-t-xl rounded-b flex max-h-full"
      :ui="{ th: 'text-nowrap text-xs', td: 'text-(--ui-text) [&:has([role=checkbox])]:pe-4 z-10', base: 'h-full' }"
      @select="onSelect"
    >
      <template #action-cell="{ row }">
        <div class="flex w-full justify-center">
          <UButton
            icon="i-fluent-eye-24-filled"
            variant="soft"
            square
            class="rounded-full"
            :to="{ path: '/leads', query: { leadId: row.original._id } }"
            @click="openModalLead = true"
          />
        </div>
      </template>
      <template #name-cell="{ row }">
        <div class="">
          <p>{{ row.original.name }}</p>
          <p class="text-xs">
            {{ dateDayjs(row.original.created_at).format('D MMM YYYY h:mm A') }}
          </p>
        </div>
      </template>
      <template #source-cell="{ row }">
        <div class="flex gap-2">
          <img
            :src="row.original.source.icon"
            class="shrink-0 size-6 rounded-full"
          >
          <p>{{ row.original.source.name }}</p>
        </div>
      </template>
      <template #assigned-cell="{ row }">
        <SelectBrokerLead :default-value="row.original.assigned" />
      </template>
      <template #postponed_date_at-cell="{ row }">
        <SelectReminderToContactLead :default-value="row.original.postponed.date_at" />
      </template>
      <template #reviewed_date_at-cell="{ row }">
        <UButton
          v-if="row.original.reviewed.date_at && row.original.created_at && itsImmediate(row.original.created_at, row.original.reviewed.date_at)"
          icon="i-fluent-flash-24-regular"
          class="rounded-full p-2"
          color="warning"
        />
        <span v-else />
      </template>
      <template #external_broker-cell="{ row }">
        <IconExternalBroker v-if="row.original.external_broker" />
      </template>
    </UTable>
    <div class="px-4 py-3.5 text-sm text-muted">
      {{ table?.tableApi?.getFilteredSelectedRowModel().rows.length || 0 }} of
      {{ table?.tableApi?.getFilteredRowModel().rows.length || 0 }} row(s) selected.
    </div>
    <LeadModalDetail v-model:open="openModalLead" />
  </section>
</template>
