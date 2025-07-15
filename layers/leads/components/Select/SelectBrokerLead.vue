<script setup lang="ts">
import type { SelectMenuItem, SelectProps } from '@nuxt/ui';
import type { Broker } from '~/layers/brokers/types/brokers';

interface Props {
  assigned?: string;
  ui?: SelectProps['ui'];
  size?: SelectProps['size'];
  placeholder?: SelectProps['placeholder'];
  disabled?: SelectProps['disabled'];
  variant?: SelectProps['variant'];
}

const props = defineProps<Props>();
const brokersStore = useBrokersStore();
// Es recomendable usar el get brokers antes de otra función que lo necesite
// para evitar problemas de sincronización y asegurar que los datos estén disponibles.
// Ej. La tabla de leads espera que los brokers estén cargados antes de renderizar.
await brokersStore.getBrokers();

const brokerAssigned = ref<Broker | undefined>(brokersStore.findBrokerById(props.assigned));

const brokerAssignedSelected = ref(brokerAssigned.value
  ? {
      label: brokerAssigned.value?.name,
      value: brokerAssigned.value?._id,
      avatar: {
        src: brokerAssigned.value?.avatar,
        alt: brokerAssigned.value?.name,
      },
    }
  : undefined);

const items = computed<SelectMenuItem[]>(() => {
  return brokersStore.brokers.map((broker: Broker) => ({
    label: broker.name,
    value: broker._id,
    avatar: {
      src: broker.avatar,
      alt: broker.name,
    },
  }));
});
</script>

<template>
  <USelectMenu
    v-model="brokerAssignedSelected"
    :avatar="brokerAssignedSelected?.avatar"
    :items="items"
    class="w-48"
    :search-input="{ placeholder: 'Buscar' }"
    :ui="{
      ...props.ui,
      base: brokerAssignedSelected?.avatar ? `${props.ui?.base} ps-12 py-3` : `${props.ui?.base}`,
      leading: 'ps-2 h-full py-2',
      leadingAvatarSize: 'xs',
      itemLeadingAvatarSize: 'xs',
      itemLeadingAvatar: 'size-8 shrink-0',
    }"
    :size="props.size"
    :placeholder="props.placeholder"
    :disabled="props.disabled"
    :variant="props.variant"
  >
    <template #empty>
      Sin brokers
    </template>
  </USelectMenu>
</template>
