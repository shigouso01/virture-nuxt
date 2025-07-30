<script lang="ts" setup>
import { ref, onMounted, resolveComponent } from 'vue';

import type { DropdownMenuItem } from '@nuxt/ui';
import Properties_Card from '../components/Properties_Card.vue';
// import ModalModificar from '../components/ModalModificar.vue';

const openModal = ref(false);
onMounted(() => {
  openModal.value = true;
});

definePageMeta({
  auth: false,
});

const UButton = resolveComponent('UButton');
const UDropdownMenu = resolveComponent('UDropdownMenu');

const options = ref<DropdownMenuItem[]>([
  {
    label: 'A-Z',
  },
  {
    label: 'Z-A',
  },
  /* {
    label: 'Recorridos recientes', click: () => ordenarPorFecha('reciente'),
  },
  {
    label: 'Recorridos antiguos', click: () => ordenarPorFecha('antigua'),
  }, */
]);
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
      <div class="flex md:flex-row">
        <Properties_Card />
      </div>
    </div>
  </div>
</template>
