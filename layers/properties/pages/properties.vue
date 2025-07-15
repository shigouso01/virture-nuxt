<script setup lang="ts">
definePageMeta({ name: 'properties' });
useHead({ title: 'Propiedades' });

const { locale } = useI18n();
</script>

<template>
  <section class="pb-4 h-full flex flex-col">
    <PropertiesFilters />

    <div
      class="flex-1"
    >
      <PropertiesTable :key="locale" />
    </div>
  </section>
</template>
