<script setup lang="ts">
interface Emits {
  (e: 'click:createBroker'): void;
}

const emit = defineEmits<Emits>();

const brokersStore = useBrokersStore();
const route = useRoute();
const router = useRouter();

onMounted(() => {
  if (route.query.search) {
    brokersStore.query.search = route.query.search as string;
  }
});

watch(() => brokersStore.query.search, (newSearch) => {
  const query = { ...route.query };

  if (newSearch) query.search = newSearch;
  else delete query.search;

  router.push({ query });
});
</script>

<template>
  <div class="mt-3 mb-4">
    <div class="flex flex-wrap gap-x-3 gap-y-4 justify-end items-center">
      <UInput
        v-model="brokersStore.query.search"
        :placeholder="$t('message.labels.search')"
        icon="i-fluent-search-24-regular"
        variant="soft"
        size="lg"
        class="w-full sm:max-w-xs"
        :ui="{ base: 'text-sm px-4 py-3' }"
      />
      <UButton
        icon="i-fluent-add-24-regular"
        :label="$t('message.buttons.add_broker')"
        block
        class="px-4 py-3 grow sm:max-w-44"
        @click="emit('click:createBroker')"
      />
    </div>
  </div>
</template>
