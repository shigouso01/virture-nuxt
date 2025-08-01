<script setup lang="ts">
import type { AssignmentUser } from '../../types/assignment';
import draggable from 'vuedraggable';

interface Props {
  assignedBrokers: AssignmentUser[];
}

const props = defineProps<Props>();
const { t } = useI18n();

const isOpen = defineModel<boolean>();
const localBrokers = ref<AssignmentUser[]>([]);

watch(() => props.assignedBrokers, (newBrokers) => {
  localBrokers.value = [...newBrokers];
}, { immediate: true });

const drag = ref(false);

const dragOptions = computed(() => {
  return {
    animation: 200,
    group: 'description',
    disabled: false,
    ghostClass: 'ghost',
  };
});
</script>

<template>
  <USlideover
    v-model:open="isOpen"
    side="right"
    title="Editar Carrusel de Asignación"
    :description="`Asesores en el Carrusel (${localBrokers.length})`"
    :ui="{ footer: 'flex flex-col gap-2' }"
  >
    <template #body>
      <div
        v-if="localBrokers.length > 0"
        class="space-y-4"
      >
        <div class="flex items-center justify-between">
          <p class="text-sm text-dimmed">
            Arrastra para reordenar
          </p>
        </div>

        <draggable
          v-model="localBrokers"
          item-key="order"
          class="flex flex-col gap-2"
          :component-data="{
            tag: 'ul',
            type: 'transition-group',
            name: !drag ? 'flip-list' : null,
          }"
          v-bind="dragOptions"
          handle=".handle"
          @start="drag = true"
          @end="drag = false"
        >
          <template #item="{ element: broker }">
            <UCard
              class="border border-muted hover:bg-muted transition-colors list-group-item"
              :ui="{ body: 'flex items-center gap-3' }"
            >
              <UButton
                icon="i-fluent-re-order-dots-vertical-24-filled"
                class="p-0 handle"
                color="neutral"
                size="sm"
                variant="link"
              />

              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <p class="font-medium text-sm truncate">
                    {{ broker.name }}
                  </p>
                  <UBadge
                    :color="broker.isAvailable ? 'success' : 'error'"
                    variant="soft"
                    size="sm"
                  >
                    {{ broker.isAvailable ? t('message.labels.available') : t('message.labels.not_available') }}
                  </UBadge>
                </div>
                <p class="text-xs text-muted truncate mt-0.5">
                  {{ broker.email }}
                </p>
                <div class="flex items-center gap-3 mt-1">
                  <span class="text-xs text-muted">
                    {{ broker.assignedLeads }} leads
                  </span>
                  <span
                    v-if="broker.guard"
                    class="text-xs text-muted"
                  >
                    {{ t('message.labels.guard') }}: {{ broker.guard }}
                  </span>
                </div>
              </div>
            </UCard>
          </template>
        </draggable>
      </div>

      <div
        v-else
        class="text-center py-8 text-gray-500"
      >
        <UIcon
          name="i-lucide-users"
          class="w-12 h-12 mx-auto mb-2 opacity-50"
        />
        <p>{{ t('message.labels.no_brokers_in_carousel') }}</p>
      </div>
    </template>
    <template #footer="{ close }">
      <UButton
        :label="$t('message.buttons.cancel')"
        color="neutral"
        block
        variant="outline"
        @click="close"
      />
      <UButton
        :label="$t('message.buttons.save')"
        block
        color="primary"
      />
    </template>
  </USlideover>
</template>

<style>
.button {
  margin-top: 35px;
}

.flip-list-move {
  transition: transform 0.5s;
}

.no-move {
  transition: transform 0s;
}

.ghost {
  opacity: 0.5;
  background: var(--ui-bg-elevated);
}
</style>
