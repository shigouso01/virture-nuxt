<script setup lang="ts">
import { ref, resolveComponent } from 'vue';
import type { DropdownMenuItem } from '@nuxt/ui';
import { UIcon } from '#components';

const cards = [
  { id: 1,
    title: 'Aldea coba I' },
  { id: 2,
    title: 'Aldea coba II' },
  { id: 3,
    title: 'Aldea coba III' },
];

const query = ref('');

const onSearch = () => {
  // console.log('Buscando:', query.value);
  // Aquí puedes emitir un evento o redirigir
};
const UDropdownMenu = resolveComponent('UDropdownMenu');

const options = ref<DropdownMenuItem[]>([
  {
    label: 'Profile',
  },
]);
</script>

<template>
  <div>
    <div class="mb-2 max-w-full flex md:flex-row flex-col justify-between items-start gap-4">
      <h2 class="text-xl md:text-3xl font-semibold mb-1">
        Historial de recorridos
      </h2>
      <div
        class="relative w-full max-w-md hover:text-[var(--color-primary)]"
        @submit.prevent="onSearch"
      >
        <UIcon
          name="fluent-mdl2:search"
          class="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#959595] w-5 h-5"
        />
        <input
          v-model="query"
          type="text"
          placeholder="Buscar..."
          class="w-full px-10 py-2 border-1 border-purple-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
      </div>
    </div>
    <div class="mb-3 flex flex-col gap-2">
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

    <div class="relative w-full">
      <div class="flex overflow-x-auto gap-4 scroll-smooth px-4 py-4 md:items-start items-center">
        <div
          class="min-w-full md:min-w-[300px] max-w-[300px] flex-shrink-0"
        >
          <TourCard
            v-for="card in cards"
            :key="card.id"
            :name="card.title"
          />
        </div>
      </div>
    </div>
  </div>
</template>
