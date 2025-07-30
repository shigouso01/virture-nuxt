<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui';

interface Recorrido {
  nombreRecorrido: string;
  asesor: string;
  prospecto: string;
  propiedadesVisitadas: number;
}

const data = ref<Recorrido[]>([
  {
    nombreRecorrido: 'Recorrido Norte',
    asesor: 'Juan Pérez',
    prospecto: 'Carlos Gómez',
    propiedadesVisitadas: 5,
  },
  {
    nombreRecorrido: 'Recorrido Centro',
    asesor: 'María López',
    prospecto: 'Ana Martínez',
    propiedadesVisitadas: 3,
  },
  {
    nombreRecorrido: 'Recorrido Sur',
    asesor: 'Pedro Sánchez',
    prospecto: 'Luisa Fernández',
    propiedadesVisitadas: 7,
  },
  {
    nombreRecorrido: 'Recorrido Este',
    asesor: 'Laura García',
    prospecto: 'Miguel Rodríguez',
    propiedadesVisitadas: 4,
  },
  {
    nombreRecorrido: 'Recorrido Oeste',
    asesor: 'David Torres',
    prospecto: 'Sofía Ramírez',
    propiedadesVisitadas: 6,
  },
]);

const columns: TableColumn<Recorrido>[] = [
  {
    accessorKey: 'nombreRecorrido',
    header: 'Nombre recorrido',
  },
  {
    accessorKey: 'asesor',
    header: 'Asesor',
  },
  {
    accessorKey: 'prospecto',
    header: 'Prospecto',
  },
  {
    accessorKey: 'propiedadesVisitadas',
    header: 'Propiedades visitadas',
  },
];

const stringToHash = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
};
</script>

<template>
  <UTable
    :data="data"
    :columns="columns"
    class="flex-1 max-h-60"
  >
    <template #asesor-cell="{ row }">
      <div class="flex items-center gap-3">
        <UAvatar
          :src="`https://i.pravatar.cc/120?u=${stringToHash(row.original.asesor)}`"
          size="lg"
          :alt="`${row.original.asesor} avatar`"
        />
        <div>
          <p class="font-medium text-highlighted">
            {{ row.original.asesor }}
          </p>
        </div>
      </div>
    </template>

    <template #prospecto-cell="{ row }">
      <div class="flex items-center gap-3">
        <UAvatar
          :src="`https://i.pravatar.cc/120?u=${stringToHash(row.original.prospecto)}`"
          size="lg"
          :alt="`${row.original.prospecto} avatar`"
        />
        <div>
          <p class="font-medium text-highlighted">
            {{ row.original.prospecto }}
          </p>
        </div>
      </div>
    </template>
  </UTable>
</template>
