<script setup lang="ts">
import type { AssignmentUser } from '../../types/assignment';
import type { Broker } from '../../../brokers/types/brokers';

interface Props {
  assignedBrokers: AssignmentUser[];
}

const props = defineProps<Props>();

const { t } = useI18n();
const { getBrokers } = useBrokersStore();

const availableBrokers = ref<Broker[]>([]);

const filteredBrokers = computed(() => {
  const assignedIds = new Set(props.assignedBrokers.map(b => b._id));
  return availableBrokers.value.filter(broker => !assignedIds.has(broker._id));
});

onMounted(async () => {
  availableBrokers.value = await getBrokers() || [];
});
</script>

<template>
  <UPopover>
    <UButton
      color="primary"
      icon="i-fluent-person-add-24-regular"
      size="sm"
    >
      {{ t('message.buttons.add_broker') }}
    </UButton>

    <template #content>
      <div class="p-4 w-80">
        <div class="flex flex-col gap-y-4">
          <h4 class="font-medium">
            {{ t('message.titles.add_brokers') }}
          </h4>

          <div
            v-if="filteredBrokers.length > 0"
            class="space-y-2 max-h-64 overflow-y-auto"
          >
            <div
              v-for="broker in filteredBrokers"
              :key="broker._id"
              class="flex items-center justify-between p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div class="flex-1 min-w-0">
                <p class="font-medium text-sm truncate">
                  {{ broker.name }}
                </p>
                <p class="text-xs text-gray-500 truncate">
                  {{ broker.primaryEmail }}
                </p>
                <p
                  v-if="broker.leadCount > 0"
                  class="text-xs text-gray-400"
                >
                  {{ broker.leadCount }} {{ t('message.labels.leads') }}
                </p>
              </div>

              <UButton
                icon="i-lucide-plus"
                color="primary"
                variant="ghost"
                size="sm"
              />
            </div>
          </div>

          <div
            v-else
            class="text-center py-4 text-gray-500"
          >
            <UIcon
              name="i-lucide-users"
              class="w-8 h-8 mx-auto mb-2 opacity-50"
            />
            <p class="text-sm">
              {{ t('message.labels.no_brokers_available') }}
            </p>
          </div>
        </div>
      </div>
    </template>
  </UPopover>
</template>
