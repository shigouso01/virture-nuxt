<script setup lang="ts">
import type { AssignmentCarousel } from '../types/assignment';

definePageMeta({ name: 'assignment' });

const mockCarouselsData: AssignmentCarousel[] = [
  {
    name: 'Carrusel Principal',
    tags: ['Campaña General', 'Lead Orgánico'],
    users: [
      {
        _id: '1',
        name: 'Juan Pérez',
        email: 'juan.perez@example.com',
        assignedLeads: 15,
        isAvailable: true,
        guard: 'N/A',
        isNext: true,
      },
      {
        _id: '2',
        name: 'María González',
        email: 'maria.gonzalez@example.com',
        assignedLeads: 8,
        isAvailable: false,
        guard: 'N/A',
      },
      {
        _id: '3',
        name: 'Carlos Rodríguez',
        email: 'carlos.rodriguez@example.com',
        assignedLeads: 22,
        isAvailable: true,
        guard: 'N/A',
        isPrevious: true,
      },
      {
        _id: '4',
        name: 'Ana Martínez',
        email: 'ana.martinez@example.com',
        assignedLeads: 5,
        isAvailable: true,
        guard: 'N/A',
      },
    ],
  },
  {
    name: 'Carrusel Departamentos',
    tags: ['Torre Esmeralda', 'Departamentos Premium'],
    users: [
      {
        _id: '5',
        name: 'Roberto Silva',
        email: 'roberto.silva@example.com',
        assignedLeads: 12,
        isAvailable: true,
        guard: 'N/A',
      },
      {
        _id: '6',
        name: 'Laura Herrera',
        email: 'laura.herrera@example.com',
        assignedLeads: 18,
        isAvailable: true,
        guard: 'N/A',
        isNext: true,
      },
      {
        _id: '7',
        name: 'Diego Morales',
        email: 'diego.morales@example.com',
        assignedLeads: 3,
        isAvailable: false,
        guard: 'N/A',
      },
    ],
  },
  {
    name: 'Carrusel Casas',
    users: [
      {
        _id: '8',
        name: 'Patricia López',
        email: 'patricia.lopez@example.com',
        assignedLeads: 25,
        isAvailable: true,
        guard: 'N/A',
        isPrevious: true,
      },
      {
        _id: '9',
        name: 'Fernando Castro',
        email: 'fernando.castro@example.com',
        assignedLeads: 9,
        isAvailable: true,
        guard: 'N/A',
        isNext: true,
      },
      {
        _id: '10',
        name: 'Sofía Ramírez',
        email: 'sofia.ramirez@example.com',
        assignedLeads: 14,
        isAvailable: false,
        guard: 'N/A',
      },
      {
        _id: '11',
        name: 'Miguel Torres',
        email: 'miguel.torres@example.com',
        assignedLeads: 7,
        isAvailable: true,
        guard: 'N/A',
      },
    ],
  },
  {
    name: 'Carrusel Premium',
    tags: ['VIP', 'Leads Exclusivos', 'Alta Conversión'],
    users: [
      {
        _id: '12',
        name: 'Isabella Vargas',
        email: 'isabella.vargas@example.com',
        assignedLeads: 31,
        isAvailable: true,
        guard: 'N/A',
        isNext: true,
      },
      {
        _id: '13',
        name: 'Ricardo Mendoza',
        email: 'ricardo.mendoza@example.com',
        assignedLeads: 19,
        isAvailable: true,
        guard: 'N/A',
      },
      {
        _id: '14',
        name: 'Valeria Jiménez',
        email: 'valeria.jimenez@example.com',
        assignedLeads: 11,
        isAvailable: false,
        guard: 'N/A',
      },
    ],
  },
  {
    name: 'Carrusel Inactivo',
    tags: ['Prueba'],
    users: [],
  },
];

const onAddBroker = () => {
  console.log('Add broker clicked');
};

const onViewLogs = () => {
  console.log('View logs clicked');
};

const onRemoveUser = (userId: string) => {
  console.log('Remove user:', userId);
};

const onUpdateUserAvailability = (userId: string, isAvailable: boolean) => {
  for (const carousel of mockCarouselsData) {
    const user = carousel.users.find(u => u._id === userId);
    if (user) {
      user.isAvailable = isAvailable;
      break;
    }
  }
};
</script>

<template>
  <section class="pb-4 h-full flex flex-col space-y-6">
    <div class="p-6 flex items-center justify-between">
      <h1 class="text-2xl font-bold">
        Asignación
      </h1>
      <UButton
        color="primary"
        variant="outline"
        icon="i-fluent-add-24-regular"
      >
        Agregar carrusel
      </UButton>
    </div>

    <div class="px-6">
      <UCard class="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <div class="flex items-start gap-4">
          <Icon
            name="fluent:info-24-regular"
            class="w-5 h-5 text-blue-600 mt-0.5"
          />
          <div class="space-y-2">
            <h3 class="text-sm font-semibold text-blue-800 dark:text-blue-200">
              Guía de indicadores
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-blue-700 dark:text-blue-300">
              <div class="flex items-center gap-2">
                <Icon
                  name="fluent:play-24-regular"
                  class="w-4 h-4"
                />
                <span>Usuario siguiente en turno</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-4 h-2 bg-blue-200 dark:bg-blue-700 rounded" />
                <span>Usuario anterior (último asignado)</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-4 h-2 bg-red-200 dark:bg-red-800 rounded" />
                <span>Usuario no disponible</span>
              </div>
            </div>
          </div>
        </div>
      </UCard>
    </div>

    <div class="flex flex-col px-6 gap-y-14">
      <TableAssignment
        v-for="carousel in mockCarouselsData"
        :key="carousel.name"
        :info="carousel"
        @click:add-broker="onAddBroker"
        @click:view-logs="onViewLogs"
        @click:remove-user="onRemoveUser"
        @update:user-availability="onUpdateUserAvailability"
      />
    </div>
  </section>
</template>
