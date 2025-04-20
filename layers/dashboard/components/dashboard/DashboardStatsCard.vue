<script setup lang="ts">
const stats = computed(() => {
  return [
    {
      phase: 'Lead activos',
      total: 123,
      label: 'Ultimos 7 días',
      badge: '+26.5%',
      items: [
        {
          label: 'Abril 07 - Abril 14',
          value: '6,380',
        },
        {
          label: 'Semana pasada',
          value: '4,298',
        },
      ],
    },
    {
      phase: 'Lead desactivados',
      total: 78,
      label: 'Ultimos 7 días',
      badge: '-16.5%',
      items: [
        {
          label: 'Abril 07 - Abril 14',
          value: '4,380',
        },
        {
          label: 'Semana pasada',
          value: '3,298',
        },
      ],
    },
    {
      phase: 'Lead asigandos',
      total: 329,
      label: 'Ultimos 7 días',
      badge: '+6.5%',
      items: [
        {
          label: 'Abril 07 - Abril 14',
          value: '2,380',
        },
        {
          label: 'Semana pasada',
          value: '2,398',
        },
      ],
    },
    {
      phase: 'Lead asigandos',
      total: 329,
      label: 'Ultimos 7 días',
      badge: '+6.5%',
      items: [
        {
          label: 'Abril 07 - Abril 14',
          value: '2,380',
        },
        {
          label: 'Semana pasada',
          value: '2,398',
        },
      ],
    },
    {
      phase: 'Lead por perfilar',
      total: 229,
      label: 'Ultimos 7 días',
      badge: '+6.5%',
      items: [
        {
          label: 'Abril 07 - Abril 14',
          value: '1,380',
        },
        {
          label: 'Semana pasada',
          value: '1,398',
        },
      ],
    },
    {
      phase: 'Lead en recorridos',
      total: 129,
      label: 'Ultimos 7 días',
      badge: '+6.5%',
      items: [
        {
          label: 'Abril 07 - Abril 14',
          value: '680',
        },
        {
          label: 'Semana pasada',
          value: '698',
        },
      ],
    },
  ];
});
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    <DashboardStatCard
      v-for="stat in stats"
      :key="stat.phase"
      :stat="stat"
    />
  </div>
</template>
