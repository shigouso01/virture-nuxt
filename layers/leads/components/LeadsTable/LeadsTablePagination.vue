<script setup lang="ts">
const leadsStore = useLeadsStore();

onBeforeRouteUpdate(async () => {
  await leadsStore.getLeads();
});

async function changePage() {
  await navigateTo({ path: '/leads', query: { page: leadsStore.query.page } });
}
</script>

<template>
  <UPagination
    v-model:page="leadsStore.query.page"
    :total="leadsStore.total || 0"
    :page-size="leadsStore.query.limit"
    show-first
    show-last
    @update:page="changePage"
  />
</template>
