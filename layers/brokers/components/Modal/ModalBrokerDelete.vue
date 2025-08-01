<script setup lang="ts">
interface Props {
  brokerId: string | undefined;
}
const props = defineProps<Props>();

const open = defineModel<boolean>('open');
const brokerStore = useBrokerStore();

watchEffect(async () => {
  if (open.value && props.brokerId) {
    await brokerStore.getBrokerById(props.brokerId);
  }
});

const broker = computed(() => brokerStore.broker);
</script>

<template>
  <UModal
    v-model:open="open"
    title="Eliminar Asesor"
    :ui="{
      content: 'max-h-dvh sm:h-auto lg:max-w-xl',
      description: 'w-full',
      wrapper: 'w-full',
    }"
  >
    <template #description>
      <div
        v-if="brokerStore.status === 'loading'"
        class="grid grid-cols-1 max-w-10/12 gap-2 mt-2"
      >
        <USkeleton class="h-4 w-full" />
        <USkeleton class="h-4 w-[200px]" />
      </div>
      <div
        v-if="brokerStore.status === 'success'"
        class="flex flex-col gap-y-1"
      >
        <p>¿Seguro que deseas eliminar a <span class="font-medium text-highlighted">{{ broker?.name }}</span> de tu lista de asesores?</p>
        <p>Esta acción no se puede deshacer.</p>
      </div>
    </template>
    <template #footer>
      <UButton
        :label="$t('message.buttons.cancel')"
        size="lg"
        color="neutral"
        variant="ghost"
        block
      />
      <UButton
        :label="$t('message.buttons.delete')"
        :disabled="brokerStore.status !== 'success'"
        color="error"
        size="lg"
        block
      />
    </template>
  </UModal>
</template>
