<script setup lang="ts">
definePageMeta({ name: 'properties' });
useHead({ title: 'Propiedades' });
</script>

<template>
  <section class="pb-4 h-full flex flex-col">
    <PropertiesFilters />

    <div
      class="flex-1"
    >
      <PropertiesTable />
    </div>
  </section>
</template>
