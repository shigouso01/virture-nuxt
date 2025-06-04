<script setup lang="ts">
import type { Broker } from '../types/lead';

interface Props {
  defaultValue?: Broker;
}
const props = defineProps<Props>();
const items = ref<Broker[]>([]);
const emptyValue = ref<Broker>({
  _id: '',
  active: true,
  email: '',
  name: 'Sin asignar',
  media: { src: '' },
  real_estate_group_list: [],
});
const value = ref(props.defaultValue ?? emptyValue);
</script>

<template>
  <USelectMenu
    v-model="value"
    :items="items"
    label-key="name"
    class="w-48"
    variant="soft"
    :search-input="{ placeholder: 'Buscar' }"
  >
    <template #empty>
      Sin brokers
    </template>
  </USelectMenu>
</template>
