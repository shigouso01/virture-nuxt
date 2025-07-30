<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';

const items: DropdownMenuItem[] = [
  {
    label: 'CSV',
    icon: 'i-mdi-file-delimited',
  },
  {
    label: 'PDF',
    icon: 'i-lucide-file-text',
  },
];
</script>

<template>
  <UButtonGroup>
    <UButton
      color="primary"
      variant="solid"
      label="Exportar"
    />

    <UDropdownMenu :items="items">
      <UButton
        color="primary"
        variant="solid"
        icon="i-lucide-chevron-down"
      />
    </UDropdownMenu>
  </UButtonGroup>
</template>
