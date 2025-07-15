<script setup lang="ts">
import type { SelectProps } from '@nuxt/ui';
import type { LeadPhase } from '../../types/phases';

interface Props {
  phase?: string;
  ui?: SelectProps['ui'];
  size?: SelectProps['size'];
  placeholder?: SelectProps['placeholder'];
  disabled?: SelectProps['disabled'];
  variant?: SelectProps['variant'];
}

const props = defineProps<Props>();

const leadPhasesStore = useLeadPhasesStore();
leadPhasesStore.getPhases();

const leadPhaseSelected = ref<string | undefined>(leadPhasesStore.findPhaseByName(props.phase)?._id);

const items = computed(() => {
  return leadPhasesStore.phases.map((phase: LeadPhase) => ({
    label: phase.name,
    value: phase._id,
  }));
});
</script>

<template>
  <USelect
    v-model="leadPhaseSelected"
    :loading="leadPhasesStore.status === 'loading'"
    :items="items"
    :ui="props.ui"
    :size="props.size"
    :placeholder="props.placeholder"
    :disabled="props.disabled"
    :variant="props.variant"
  />
</template>
