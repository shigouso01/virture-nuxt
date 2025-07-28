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
    title="Detalle del broker"
    description="Agregar asesor inmobiliario"
    :ui="{
      description: 'sr-only',
      title: 'sr-only',
      content: 'w-full max-h-dvh h-full sm:h-auto lg:max-w-5xl',
      header: 'min-h-0 py-0',
    }"
    class="divide-y-0"
  >
    <template #body>
      <div
        v-if="broker"
        class="flex flex-col"
      >
        <UAvatar
          :src="broker.avatar"
          :alt="`${broker.name} alt`"
          class="size-32 mb-3"
        />
        <div class="flex items-center h-min gap-x-3 pb-4 mb-5 border-b border-default">
          <div>
            <label class="text-xs text-(--ui-text-muted)">
              Fecha de registro:
            </label>
            <p class="text-sm font-medium">
              11 de junio de 2025
            </p>
          </div>
          <span class="w-px h-10 bg-(--ui-bg-muted)" />
          <div>
            <label class="text-xs text-(--ui-text-muted)">
              Ultima Actualización:
            </label>
            <p class="text-sm font-medium">
              30 de mayo de 2025
            </p>
          </div>
        </div>
        <div
          class="flex flex-col lg:flex-row justify-between gap-x-4 gap-y-5"
        >
          <div class="flex flex-col gap-y-6">
            <div
              class="grid grid-cols-1 sm:grid-cols-2 content-start gap-x-4 gap-y-6 mb-3"
            >
              <UFormField
                label="Nombre"
                name="name"
                class="opacity-75"
                :ui="{ label: 'font-normal' }"
              >
                <UInput
                  :value="broker.name"
                  disabled
                  variant="soft"
                  size="xl"
                  icon="i-fluent-person-24-filled"
                  class="w-full"
                />
              </UFormField>
              <UFormField
                label="Role"
                name="role"
                class="opacity-75"
                :ui="{ label: 'font-normal' }"
              >
                <UInput
                  size="xl"
                  disabled
                  variant="soft"
                  icon="i-fluent-mail-24-filled"
                  class="w-full"
                />
              </UFormField>
              <UFormField
                label="Email"
                name="email"
                class="opacity-75"
                :ui="{ label: 'font-normal' }"
              >
                <UInput
                  :value="broker.primaryEmail"
                  size="xl"
                  disabled
                  variant="soft"
                  icon="i-fluent-mail-24-filled"
                  class="w-full"
                />
              </UFormField>
              <UFormField
                label="Teléfono"
                name="phone"
                class="opacity-75"
                :ui="{ label: 'font-normal' }"
              >
                <UInput
                  :value="broker.phone"
                  size="xl"
                  name="phone"
                  disabled
                  variant="soft"
                  icon="i-fluent-call-24-filled"
                  class="w-full"
                  autocomplete="off"
                />
              </UFormField>
            </div>
            <div class="flex flex-col">
              <p class="text-sm font-medium mb-3">
                Desarrollos
              </p>
              <div class="flex flex-wrap gap-x-2 gap-y-3">
                <template
                  v-for="i in 100"
                  :key="i"
                >
                  <UBadge
                    v-if="i % 6 == 0"
                    :label="`Desarrollo ${i}`"
                    variant="soft"
                    color="primary"
                  />
                </template>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-1 content-start gap-3 w-full lg:max-w-sm">
            <StatBrokerDetail class="w-full" />
          </div>
        </div>
      </div>
    </template>
  </UModal>
</template>
