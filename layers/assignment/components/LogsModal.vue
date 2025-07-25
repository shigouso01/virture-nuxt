<script setup lang="ts">
import type { LogEntry } from '../types/assignment';
import type { ButtonProps } from '@nuxt/ui';

interface LogsModalProps {
  carouselName: string;
  logs?: LogEntry[];
}

defineProps<LogsModalProps>();

const open = defineModel<boolean>('open', { default: false });

const { t } = useI18n();

const getLogTypeColor = (tipo: string): ButtonProps['color'] => {
  switch (tipo) {
    case 'assignment':
      return 'success';
    case 'removal':
      return 'error';
    case 'availability':
      return 'warning';
    default:
      return 'neutral';
  }
};
</script>

<template>
  <UModal
    v-model:open="open"
    :title="`${t('message.labels.logs')} - ${carouselName}`"
  >
    <template #body>
      <div class="flex flex-col gap-3">
        <UCard
          v-for="(log, index) in logs"
          :key="index"
          :ui="{ body: 'flex items-start gap-3' }"
        >
          <div class="grow">
            <p class="text-sm text-gray-900 dark:text-gray-100 mb-1">
              {{ log.text }}
            </p>
            <p class="text-xs text-gray-500 dark:text-gray-400">
              {{ dateDayjs(log.createdAt).format('DD/MM/YYYY HH:mm') }}
            </p>
          </div>
          <UBadge
            :color="getLogTypeColor(log.tipo)"
            variant="soft"
            size="sm"
            class="mt-0.5 capitalize"
          >
            {{ log.tipo }}
          </UBadge>
        </UCard>

        <div
          v-if="logs?.length === 0"
          class="text-center py-8"
        >
          <Icon
            name="i-fluent-document-24-regular"
            class="w-12 h-12 text-gray-400 mx-auto mb-3"
          />
          <p class="text-gray-500">
            {{ t('message.labels.no_logs_available') }}
          </p>
        </div>
      </div>
    </template>
  </UModal>
</template>
