<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui';
import FaceIcon from '../components/FaceIcon.vue';

interface Recorrido {
  nombrePropiedad: string;
  calificacion: string;
  hora: string;
}

const data = ref<Recorrido[]>([
  {
    nombrePropiedad: 'Recorrido Norte',
    hora: '3:11 p.m.',
    calificacion: 'Buen inmueble, acogedor',
  },
  {
    nombrePropiedad: 'Recorrido Centro',
    hora: '3:11 p.m.',
    calificacion: 'Buen inmueble, acogedor',
  },
  {
    nombrePropiedad: 'Recorrido Sur',
    hora: '3:11 p.m.',
    calificacion: 'Buen inmueble, acogedor',
  },
  {
    nombrePropiedad: 'Recorrido Este',
    hora: '3:11 p.m.',
    calificacion: 'Buen inmueble, acogedor',
  },
  {
    nombrePropiedad: 'Recorrido Oeste',
    hora: '3:11 p.m.',
    calificacion: 'Buen inmueble, acogedor',
  },
]);

const columns: TableColumn<Recorrido>[] = [
  {
    accessorKey: 'nombrePropiedad',
    header: 'Nombre propiedad',
  },
  {
    accessorKey: 'hora',
    header: 'Hora',
  },
  {
    accessorKey: 'calificacion',
    header: 'Calificacion',
  },
];
</script>

<template>
  <UTable
    :data="data"
    :columns="columns"
    class="flex-1"
  >
    <template #calificacion-cell="{ row }">
      <div class="flex items-center gap-3">
        <FaceIcon />
        <div>
          <p class="font-medium text-highlighted">
            {{ row.original.calificacion }}
          </p>
        </div>
      </div>
    </template>
  </UTable>
</template>
