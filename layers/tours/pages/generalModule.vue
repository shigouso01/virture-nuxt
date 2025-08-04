<script lang="ts" setup>
import { ref, onMounted, resolveComponent } from 'vue';

import type { DropdownMenuItem } from '@nuxt/ui';
import Properties_Card from '../components/Properties_Card.vue';
// import ModalModificar from '../components/ModalModificar.vue';

const openModal = ref(false);
onMounted(() => {
  openModal.value = true;
});
interface PropertyItem {
  id: number;
  title: string;
  ubication?: string;
  price?: string;
  date?: string;
}

const allItems = ref<PropertyItem[]>([
  { id: 1, title: 'Casa en playa', ubication: 'Playa del Carmen', price: '$2,000,000', date: '2024-03-11' },
  { id: 2, title: 'Departamento céntrico', ubication: 'Cancún', price: '$1,500,000', date: '2024-03-12' },
  { id: 3, title: 'Villa con alberca', ubication: 'Tulum', price: '$3,500,000', date: '2024-03-13' },
  { id: 4, title: 'Loft minimalista', ubication: 'Playa del Carmen', price: '$1,800,000', date: '2024-03-14' },
  { id: 5, title: 'Aldea Coba III', ubication: 'Tulum', price: '$2,500,000', date: '2024-03-15' },
  { id: 6, title: 'Ático moderno', ubication: 'Cancún', price: '$2,200,000', date: '2024-03-16' },
  { id: 7, title: 'Casa de campo', ubication: 'Playa del Carmen', price: '$1,900,000', date: '2024-03-17' },
  { id: 8, title: 'Penthouse con vista al mar', ubication: 'Tulum', price: '$4,000,000', date: '2024-03-18' },
]);
function updateItems(newItems: PropertyItem[]) {
  allItems.value = newItems; // Actualiza el ref correctamente
}

definePageMeta({
  auth: false,
});

const UButton = resolveComponent('UButton');
const UDropdownMenu = resolveComponent('UDropdownMenu');

const options = ref<DropdownMenuItem[]>([
  {
    label: 'A-Z', click: () => ordenarPorNombre('az'),
  },
  {
    label: 'Z-A', click: () => ordenarPorNombre('za'),
  },

]);
const ordenarPorNombre = (orden: 'az' | 'za') => {
  allItems.value.sort((a, b) => {
    const titleA = a.title.toLowerCase();
    const titleB = b.title.toLowerCase();

    if (orden === 'az') {
      return titleA.localeCompare(titleB);
    }
    else {
      return titleB.localeCompare(titleA);
    }
  });
};
</script>

<template>
  <div class="flex flex-col gap-5">
    <h2 class="text-xl md:text-3xl font-semibold mb-1">
      Recorrido general
    </h2>
    <div class="w-full max-w-80 p-2 flex-col flex gap-2 border-b-2 pb-3 border-b-neutral-500">
      <h3 class="text-lg font-normal mb-1">
        Prospecto
      </h3>
      <div class="flex flex-row gap-3">
        <NuxtImg
          v-slot="{ src, isLoaded, imgAttrs }"
          src="https://placehold.co/40x40"
          alt="usuario"
          width="40"
          height="40"
          :custom="true"
        >
          <img
            v-if="isLoaded"
            v-bind="imgAttrs"
            :src="src"
            class="rounded-full"
            alt="usuario"
          >
        </NuxtImg>

        <div>
          <h4 class="text-sm font-semibold">
            Usuario
          </h4>
          <h4 class="text-sm font-normal">
            correo
          </h4>
        </div>
      </div>
    </div>
    <!-- para el usuario -->
    <div class=" flex flex-row gap-8">
      <UDropdownMenu
        arrow
        :items="options"
        :ui="{ content: 'w-48' }"
        width="24"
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
      <UButton
        to="/responsive"
        class=" text-white bg-purple-700 hover:bg-purple-800 focus:ring-3 focus:ring-purple-100 font-medium rounded-sm text-sm px-4 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
      >
        <span class="flex items-center gap-2">
          <span>agregar propiedad</span>
          <UIcon
            name="lucide:plus"
            class="size-5"
          />
        </span>
      </UButton>
    </div>

    <div class="flex flex-col gap-4">
      <div class="flex flex-wrap gap-4">
        <Properties_Card
          v-for="(item, index) in allItems"
          :key="item.id"
          :item="item"
          :index="index"
          :all-items="allItems"
          @update-items="updateItems"
        />
      </div>
    </div>
  </div>
</template>
