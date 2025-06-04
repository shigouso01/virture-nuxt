<script setup lang="ts">
definePageMeta({
  name: 'leads',
});
</script>

<template>
  <LeadsTable :leads="leads" />
</template>
