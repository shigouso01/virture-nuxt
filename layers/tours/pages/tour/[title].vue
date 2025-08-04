<script setup lang="ts">
import { h, ref } from 'vue';

import type { TableColumn, DropdownMenuItem } from '@nuxt/ui';

import AcceptableIcon from '~/assets/icons/acceptable.svg';
import SatisfiedIcon from '~/assets/icons/satisfied.svg';
import DissatisfiedIcon from '~/assets/icons/dissatisfied.svg';

const route = useRoute();
const title = route.params.title;
// const UBadge = resolveComponent('UBadge');
const UDropdownMenu = resolveComponent('UDropdownMenu');

const options = ref<DropdownMenuItem[]>([
  {
    label: 'Profile',
  },
]);

definePageMeta({
  auth: false,
});

const iconMap = {
  bueno: AcceptableIcon as string,
  regular: SatisfiedIcon as string,
  malo: DissatisfiedIcon as string,
};
type Properties = {
  name: string;
  date: string;
  hour: string;
  // status: 'paid' | 'failed' | 'refunded';
  price: string;
  location: string;
  feedback: string;
  symbol: string; // 'satisfecho' | 'aceptable' | 'insatisfecho'
};

const data = ref<Properties[]>([
  {
    name: 'Aldea Coba III',
    date: '2024-03-11T15:38:00',
    hour: '15:30:00',
    price: '250000',
    location: 'Calle 10 Nte Bis Gonzalo Guerrero',
    feedback: 'Buen inmueble, acogedor',
    symbol: iconMap.bueno,
  },
  {
    name: 'Puerto cancún',
    date: '2024-03-11T10:00:00',
    hour: '15:30:00',
    price: '243000',
    location: 'Calle 10 Nte Bis Gonzalo Guerrero',
    feedback: 'No me gustó mucho',
    symbol: iconMap.malo,
  },
  {
    name: 'Puerto cancún',
    date: '2024-03-11T10:00:00',
    hour: '15:30:00',
    price: '243000',
    location: 'Calle 10 Nte Bis Gonzalo Guerrero',
    feedback: 'No me gustó mucho',
    symbol: iconMap.regular,
  },

]);

// Contenido de la tabla
const columns: TableColumn<Properties>[] = [
  {
    accessorKey: 'name',
    header: 'Propiedad',
    // cell: ({ row }) => `#${row.getValue('name')}`, si es númerico usa value
  },
  {
    accessorKey: 'date',
    header: 'Fecha',
    cell: ({ row }) => {
      return new Date(row.getValue('date')).toLocaleString('en-US', {
        day: 'numeric',
        month: 'short',
      });
    },
  },
  {
    accessorKey: 'hour',
    header: 'Hora',
    cell: ({ row }) => {
      return new Date (row.getValue('date')).toLocaleString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
    },
  },
  {
    accessorKey: 'price',
    header: 'Precios',
  },
  {
    accessorKey: 'location',
    header: 'Ubicación',
    cell: ({ row }) => {
      return h('div', { class: 'hidden md:block' }, row.getValue('location'));
    },
  },
  {
    accessorKey: 'feedback',
    header: 'Calificación',
    cell: ({ row }) => {
      const texto = row.getValue('feedback') as string;
      const Icon = row.original.symbol;

      return h('div', { class: 'flex items-center gap-2' }, [
        h(Icon, {
          class: 'w-9 h-9',
          alt: 'icono' }),
        h('span', {}, texto),
      ]);
    },
  },
];
</script>

<template>
  <div class="flex flex-col gap-3">
    <div>
      <h2 class="text-xl md:text-3xl font-semibold mb-1">
        Historial → propiedades del recorrido {{ title }}
      </h2>
      <h3 class="md:text-md font-normal mb-1 text-sm">
        Consulta aqui todas las propiedades del recorrido, junto con su hora, fecha y retroalimentación correspondiente
      </h3>
    </div>
    <div>
      <div>
        <h3 class="text-md font-normal mb-2">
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
    </div>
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
    </div>
    <!-- tabla -->
    <section class="w-full overflow-x-auto rounded-lg border border-gray-200">
      <UTable
        :data="data"
        :columns="columns"
        class="min-w-[700px] text-sm"
      />
    </section>
    <div>
      <UButton
        to="/tourHistory"
        class="hover:text-white dark:text-white light:text-black light:bg-transparent border-1 border-black hover:bg-purple-800 focus:ring-3 focus:ring-purple-100 font-medium rounded-sm text-sm px-6 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
      >
        <span class="flex items-center gap-2">
          <span>regresar</span>
        </span>
      </UButton>
    </div>
  </div>
</template>
