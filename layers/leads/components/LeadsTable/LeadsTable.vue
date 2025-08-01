<script setup lang="ts">
import type { TableColumn, TableRow } from '@nuxt/ui';
import type { Lead } from '../../types/leads';

const UCheckbox = resolveComponent('UCheckbox');
const { t } = useI18n();

interface Props {
  leads: Lead[];
  loading?: boolean;
  total?: number;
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
    enableHiding: false,
  },
  {
    id: 'action',
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: () => t('message.tables.headers.name'),
  },
  {
    accessorKey: 'phone',
    header: () => t('message.tables.headers.phone'),
  },
  {
    accessorKey: 'email',
    header: () => t('message.tables.headers.email'),
  },
  {
    accessorKey: 'interestedIn',
    id: 'interested_in',
    header: () => t('message.tables.headers.interested_in'),
  },
  {
    accessorKey: 'budget',
    header: () => t('message.tables.headers.budget'),
  },
  {
    accessorKey: 'source',
    header: () => t('message.tables.headers.source'),
  },
  {
    accessorKey: 'assigned',
    header: () => t('message.tables.headers.assigned'),
  },
  {
    accessorKey: 'phase',
    header: () => t('message.tables.headers.phase'),
  },
  {
    accessorKey: 'postponed.date_at',
    header: () => t('message.tables.headers.postponed_date_at'),
  },
  {
    accessorKey: 'reviewed.date_at',
    header: t('message.tables.headers.reviewed_date_at'),
  },
  {
    accessorKey: 'external_broker',
    header: t('message.tables.headers.external_broker'),
  },
  {
    accessorKey: 'language',
    header: t('message.tables.headers.language'),
  },
];

// function itsImmediate(created: Date, reviewed: Date) {
//   const createdAt = dateDayjs(created);
//   const reviewedAt = dateDayjs(reviewed);
//   return reviewedAt.diff(createdAt, 'minute') <= 5;
// }

const table = useTemplateRef('table');
function onSelect(row: TableRow<Lead>) {
  row.toggleSelected(!row.getIsSelected());
}
const columnPinning = ref({
  left: ['select'],
  right: [],
});
</script>

<template>
  <section>
    <div class="flex items-center gap-2 px-4 py-3.5 overflow-x-auto">
      <UDropdownMenu
        :items="table?.tableApi?.getAllColumns().filter(column => column.getCanHide()).map(column => ({
          label: column.id,
          type: 'checkbox' as const,
          checked: column.getIsVisible(),
          onUpdateChecked(checked: boolean) {
            table?.tableApi?.getColumn(column.id)?.toggleVisibility(!!checked)
          },
          onSelect(e?: Event) {
            e?.preventDefault()
          },

        }))"
        :content="{ align: 'end' }"
      >
        <UButton
          label="Columns"
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-chevron-down"
          class="ml-auto"
          aria-label="Columns select dropdown"
        />
        <template #item-label="{ item }">
          {{ $t(`message.tables.headers.${item.label}`) }}
        </template>
      </UDropdownMenu>
    </div>
    <UTable
      ref="table"
      v-model:column-pinning="columnPinning"
      :data="leads"
      :columns="columns"
      :loading="loading"
      sticky
      class="flex-1 ring ring-(--ui-border) rounded-t-xl rounded-b flex max-h-full"
      :ui="{ th: 'text-nowrap text-xs', td: 'text-(--ui-text) px-4 py-3.5 [&:has([role=checkbox])]:pe-4 z-10', base: 'h-full' }"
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
          />
        </div>
      </template>
      <template #name-cell="{ row }">
        <div class="">
          <p>{{ row.original.name }}</p>
          <!-- <p class="text-xs">
            {{ dateDayjs(row.original.created_at).format('D MMM YYYY h:mm A') }}
          </p> -->
        </div>
      </template>
      <!-- <template #source-cell="{ row }">
        <div class="flex gap-2">
          <img
            :src="row.original.source.icon"
            class="shrink-0 size-6 rounded-full"
          >
          <p>{{ row.original.source.name }}</p>
        </div>
      </template> -->
      <template #assigned-cell="{ row }">
        <SelectBrokerLead
          :assigned="row.original.assigned"
          :placeholder="'Selecciona un broker'"
          variant="soft"
          size="lg"
          :ui="{
            base: 'rounded-xl',
            content: 'rounded-xl',
            item: 'before:rounded-lg',
          }"
        />
      </template>
      <template #phase-cell="{ row }">
        <SelectLeadPhase
          :phase="row.original.phase"
          :placeholder="'Selecciona una fase'"
          variant="soft"
          class="min-w-44 w-full"
          :ui="{ base: 'rounded-xl', content: 'rounded-xl', item: 'before:rounded-lg' }"
        />
      </template>
      <!-- <template #postponed_date_at-cell="{ row }">
        <SelectReminderToContactLead :default-value="row.original.postponed.date_at" />
      </template> -->
      <!-- <template #reviewed_date_at-cell="{ row }">
        <UButton
          v-if="row.original.reviewed.date_at && row.original.created_at && itsImmediate(row.original.created_at, row.original.reviewed.date_at)"
          icon="i-fluent-flash-24-regular"
          class="rounded-full p-2"
          color="warning"
        />
        <span v-else />
      </template> -->
      <!-- <template #external_broker-cell="{ row }">
        <IconExternalBroker v-if="row.original.external_broker" />
      </template> -->
    </UTable>
    <div class="px-4 py-3.5 text-sm text-muted flex items-center justify-between">
      <span>
        {{ table?.tableApi?.getFilteredSelectedRowModel().rows.length || 0 }} of
        {{ table?.tableApi?.getFilteredRowModel().rows.length || 0 }} row(s) selected.
      </span>
      <LeadsTablePagination />
    </div>
    <!-- <LeadModalDetail /> -->
  </section>
</template>
