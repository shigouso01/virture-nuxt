<script setup lang="ts">
definePageMeta({
  name: 'leads',
});

const route = useRoute();

const brokersStore = useBrokersStore();
const leadPhasesStore = useLeadPhasesStore();
const leadsStore = useLeadsStore();

leadsStore.query.page = parseInt(route.query.page as string) || 1;

await brokersStore.getBrokers();
await leadPhasesStore.getPhases();
await leadsStore.getLeads();
</script>

<template>
  <LeadsTable
    :leads="leadsStore.leads"
    :loading="leadsStore.status === 'loading'"
  />
</template>
