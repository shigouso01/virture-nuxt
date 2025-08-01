<template>
  <section>
    <div class="mb-2 max-w-full flex md:flex-row flex-col justify-between items-start gap-4">
      <h2 class="text-xl md:text-3xl font-semibold mb-1">
        Historial de recorridos
      </h2>
      <div
        class="relative w-full max-w-md hover:text-[var(--color-primary)]"
      >
        <UIcon
          name="fluent-mdl2:search"
          class="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#959595] w-5 h-5"
        />
        <UInput
          v-model="search"
          variant="outline"
          placeholder="Buscar..."
          class="w-52 h-8 xl:w-64 xl:h-10"
        />
      </div>
    </div>
    <div class="mb-3  flex flex-col gap-2">
      <h3 class="text-lg font-normal mb-1">
        Consulta aqui todos los recorridos finalizados
      </h3>
      <UDropdownMenu
        arrow
        :items="options"
        :ui="{ content: 'w-48' }"
        width="24"
        class="w-fit"
      >
        <UButton
          default-value
          class="gap-2 text-white bg-purple-700 hover:bg-purple-800 focus:ring-3 focus:ring-purple-100 font-medium rounded-sm text-sm px-4 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
        >
          <h2>filtrar</h2>
          <UIcon
            name="lucide:chevron-down"
            class="size-5"
          />
        </UButton>
      </UDropdownMenu>
    </div>
    <div class="w-full max-w-screen">
      <UCarousel
        v-slot="{ item }"
        class="mr-8 ml-8"
        loop
        dots
        arrows
        :items="filteredItems"
        :ui="{
          item: 'min-w-[300px] max-w-[600px] basis-1/3 shrink-0 gap-1',
        }"
      >
        <TourCard
          :key="item.id"
          :name="item.title"
        />
      </UCarousel>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, resolveComponent } from 'vue';
import type { DropdownMenuItem } from '@nuxt/ui';
import { UIcon } from '#components';

definePageMeta({
  auth: false,
});
const cards = ref([
  { id: 1,
    title: 'Aldea coba I' },
  { id: 2,
    title: 'Aldea coba II' },
  { id: 3,
    title: 'Aldea coba III' },
  { id: 4,
    title: 'Aldea Cina' },
  { id: 5,
    title: 'Casa blanca I' },
  { id: 6,
    title: 'Aldea coba IV' },
]);

const UDropdownMenu = resolveComponent('UDropdownMenu');

const options = ref<DropdownMenuItem[]>([
  {
    label: 'A-Z',
  },
  {
    label: 'Z-A',
  },
  {
    // label: 'Recorridos recientes', click: () => ordenarPorFecha('reciente'),
  },
  {
    // label: 'Recorridos antiguos', click: () => ordenarPorFecha('antigua'),
  },
]);
const search = ref('');

const filteredItems = computed(() =>
  cards.value.filter(ItemCard =>
    ItemCard.title.toLowerCase().includes(search.value.toLowerCase()),
  ),
);

/* const navigateToNewYour = async () => {
  await navigateTo('/newtour');
}; */
</script>
