<script setup lang="ts">
import type { TableColumn, TableRow } from '@nuxt/ui';
import type { AssignmentUser, TableAssignmentProps, LogEntry } from '../../types/assignment';

const props = defineProps<TableAssignmentProps>();

const { t } = useI18n();

const UBadge = resolveComponent('UBadge');
const UCheckbox = resolveComponent('UCheckbox');
const UButton = resolveComponent('UButton');
const UIcon = resolveComponent('UIcon');

const isSlideOverOpen = ref(false);
const isLogsModalOpen = ref(false);

const logs = ref<LogEntry[]>([
  {
    tipo: 'assignment',
    createdAt: new Date('2024-01-15T10:30:00'),
    text: 'Usuario Juan Pérez asignado al carrusel de ventas',
  },
  {
    tipo: 'removal',
    createdAt: new Date('2024-01-15T11:45:00'),
    text: 'Usuario María García removida del carrusel',
  },
  {
    tipo: 'availability',
    createdAt: new Date('2024-01-15T14:20:00'),
    text: 'Usuario Carlos López marcado como no disponible',
  },
]);

const emit = defineEmits<{
  'click:viewLogs': [];
  'click:removeUser': [userId: string];
  'update:userAvailability': [userId: string, isAvailable: boolean];
  'edit:broker': [broker: AssignmentUser];
}>();

const getRowBgClass = (row: TableRow<AssignmentUser>) => {
  if (row.original.isPrevious) {
    return 'bg-blue-50 dark:bg-blue-900/20';
  }
  if (!row.original.isAvailable) {
    return 'bg-red-50 dark:bg-red-900/20';
  }
  return '';
};

const columns = computed<TableColumn<AssignmentUser>[]>(() => [
  {
    id: 'next',
    header: '',
    cell: ({ row }) => {
      if (row.original.isNext) {
        return h('div', { class: 'flex justify-center' }, [
          h(UIcon, {
            name: 'i-fluent-play-24-filled',
            class: 'text-primary-500 w-5 h-5',
          }),
        ]);
      }
      return '';
    },
    meta: {
      class: {
        td: ({ row }) => getRowBgClass(row),
      },
    },
  },
  {
    accessorKey: 'position',
    header: '#',
    cell: ({ row }) => row.index + 1,
    meta: {
      class: {
        td: ({ row }) => getRowBgClass(row),
      },
    },
  },
  {
    accessorKey: 'name',
    header: t('message.tables.headers.name'),
    cell: ({ row }) => row.original.name,
    meta: {
      class: {
        td: ({ row }) => getRowBgClass(row),
      },
    },
  },
  {
    accessorKey: 'email',
    header: t('message.tables.headers.email'),
    cell: ({ row }) => row.original.email,
    meta: {
      class: {
        td: ({ row }) => getRowBgClass(row),
      },
    },
  },
  {
    accessorKey: 'assignedLeads',
    header: t('message.labels.assigned_leads'),
    cell: ({ row }) => row.original.assignedLeads.toString(),
    meta: {
      class: {
        td: ({ row }) => getRowBgClass(row),
      },
    },
  },
  {
    accessorKey: 'guard',
    header: t('message.labels.guard'),
    cell: ({ row }) => h(UBadge, {
      variant: 'soft',
      color: 'neutral',
    }, () => row.original.guard || 'N/A'),
    meta: {
      class: {
        td: ({ row }) => getRowBgClass(row),
      },
    },
  },
  {
    accessorKey: 'isAvailable',
    header: t('message.labels.available'),
    cell: ({ row }) => h(UCheckbox, {
      defaultValue: row.original.isAvailable,
      onChange: (value: boolean) =>
        emit('update:userAvailability', row.original._id, value),
    }),
    meta: {
      class: {
        td: ({ row }) => getRowBgClass(row),
      },
    },
  },
  {
    accessorKey: 'actions',
    header: t('message.tables.headers.actions'),
    cell: ({ row }) => h(UButton, {
      icon: 'i-lucide-x',
      color: 'error',
      variant: 'ghost',
      size: 'sm',
      onClick: () => emit('click:removeUser', row.original._id),
    }),
    meta: {
      class: {
        td: ({ row }) => getRowBgClass(row),
      },
    },
  },
]);

const onViewLogs = () => {
  isLogsModalOpen.value = true;
  emit('click:viewLogs');
};

const onEditCarousel = () => {
  isSlideOverOpen.value = true;
};
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-3">
          <h2
            class="text-xl font-semibold cursor-pointer hover:underline"
            @click="onEditCarousel"
          >
            {{ props.info.name }}
          </h2>
          <UBadge
            v-if="props.info.users.length === 0"
            color="warning"
            variant="soft"
            class="flex items-center gap-1"
          >
            <Icon
              name="fluent:warning-24-regular"
              class="w-4 h-4"
            />
            Asesores inactivos
          </UBadge>
        </div>
        <div
          v-if="props.info.tags && props.info.tags.length > 0"
          class="flex items-center gap-2"
        >
          <Icon
            name="fluent:tag-24-regular"
            class="w-4 h-4 text-gray-500"
          />
          <span class="text-sm text-gray-500">Tags:</span>
          <div class="flex gap-1 flex-wrap">
            <UBadge
              v-for="tag in props.info.tags"
              :key="tag"
              color="primary"
              variant="soft"
              size="sm"
            >
              {{ tag }}
            </UBadge>
          </div>
        </div>
      </div>
      <div class="flex gap-2">
        <TableAssignmentAddBrokers
          :assigned-brokers="info.users"
        />
        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          @click="onViewLogs"
        >
          {{ t('message.buttons.view_logs') }}
        </UButton>
      </div>
    </div>

    <UTable
      :data="info.users"
      :columns="columns"
      sticky
      class="ring ring-(--ui-border) rounded-xl"
      :ui="{
        tr: 'hover:bg-(--ui-bg-muted)',
        td: 'py-3 px-4 text-sm',
      }"
    >
      <template #empty>
        <div class="flex flex-col items-center justify-center py-8">
          <p class="text-gray-500">
            {{ t('message.labels.no_assigned_brokers') }}
          </p>
        </div>
      </template>
    </UTable>

    <EditAssignmentCarousel
      v-model="isSlideOverOpen"
      :assigned-brokers="info.users"
    />

    <LogsModal
      v-model:open="isLogsModalOpen"
      :carousel-name="info.name"
      :logs="logs"
    />
  </div>
</template>
