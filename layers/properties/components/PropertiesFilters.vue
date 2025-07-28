<script setup lang="ts">
import { PropertyType } from '../types/properties';

const propertiesStore = usePropertiesStore();
const route = useRoute();
const { t } = useI18n();

propertiesStore.getProperties();

interface PropertyTypeOptions {
  value?: PropertyType;
  label: string;
}

const typeOptions: PropertyTypeOptions[] = [
  { value: undefined, label: t('message.labels.all') },
  { value: PropertyType.Casa, label: t('message.labels.Casa') },
  { value: PropertyType.Departamento, label: t('message.labels.Departamento') },
  { value: PropertyType.Terreno, label: t('message.labels.Terreno') },
];

if (route.query.search) {
  propertiesStore.query.name = route.query.search as string;
}

let searchTimeout: ReturnType<typeof setTimeout> | null = null;

watch(() => propertiesStore.query.name, () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout);
    searchTimeout = null;
  }
  searchTimeout = setTimeout(async () => {
    await propertiesStore.getProperties();
    searchTimeout = null;
  }, 300);
});

watch(() => propertiesStore.query.propertyType, async () => {
  await propertiesStore.getProperties();
});
</script>

<template>
  <div class="mt-3 mb-4">
    <div class="flex flex-wrap gap-x-4 lg:gap-x-10 gap-y-4 justify-between items-center">
      <div class="flex flex-wrap md:flex-nowrap grow gap-x-3 gap-y-4 items-center">
        <UInput
          v-model="propertiesStore.query.name"
          :placeholder="$t('message.labels.search')"
          icon="i-fluent-search-24-regular"
          variant="soft"
          size="lg"
          class="w-full grow md:max-w-64 lg:max-w-1/2"
          :ui="{ base: 'text-sm px-4 py-3' }"
        />

        <USelect
          v-model="propertiesStore.query.propertyType"
          :items="typeOptions"
          :placeholder="$t('message.labels.type')"
          variant="soft"
          size="lg"
          class="grow"
          :ui="{ base: 'text-sm px-4 py-3' }"
        />
      </div>
    </div>
  </div>
</template>
