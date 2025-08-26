<script setup lang="ts">
import { useToursStore } from '../../composables/tours';
import { useTourDetail } from '../../composables/UseTourDetail';

definePageMeta({
  auth: false,
});
const route = useRoute();
// const id = route.params.id as string;
const regex = /(<([^>]+)>)/gi;

/* const allItems = ref([
  { id: 1, name: 'Casa en playa' },
  { id: 2, name: 'Departamento céntrico' },
  { id: 3, name: 'Villa con alberca' },
  { id: 4, name: 'Loft minimalista' },
  { id: 5, name: 'Aldea Coba III' },
  { id: 6, name: 'Ático moderno' },
]); */

/* const navigateToGeneral = async (id: string) => {
  await navigateTo(`/${id}/generalModule`);
}; */
const draggedIndex = ref<number>(-1);
const isDragging = ref<boolean>(false);

function formatDateTime(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

const handleDragStart = (event: DragEvent, index: number) => {
  draggedIndex.value = index;
  isDragging.value = true;

  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/html', '');
  }

  nextTick(() => {
    const target = event.target as HTMLElement;
    target.classList.add('dragging');
  });
};

const toursStore = useToursStore();
const { tour } = useTourDetail(route.params.id as string);

const allItems = computed({
  get: () => tour?.value?.propertiesData.map(p => ({ ...p, ...p.property })) ?? [],
  set: (value) => {
    if (!tour.value) return;
    tour.value.propertiesData = value;
  },
});
toursStore.getTours();

// TODO EL DRAG
const handleDragOver = (event: DragEvent, index: number) => {
  event.preventDefault();

  if (draggedIndex.value !== index && draggedIndex.value !== -1) {
    const target = event.currentTarget as HTMLElement;
    target.classList.add('drop-indicator');
  }
};

const handleDragLeave = (event: DragEvent) => {
  const target = event.currentTarget as HTMLElement;
  target.classList.remove('drop-indicator');
};

const handleDrop = (event: DragEvent, dropIndex: number) => {
  event.preventDefault();

  const target = event.currentTarget as HTMLElement;
  target.classList.remove('drop-indicator');

  if (draggedIndex.value !== -1 && draggedIndex.value !== dropIndex) {
    const items = [...unref(allItems)];
    const draggedItem = items[draggedIndex.value];
    if (!draggedItem) return;
    items.splice(draggedIndex.value, 1);

    const newIndex = draggedIndex.value < dropIndex ? dropIndex - 1 : dropIndex;
    items.splice(newIndex, 0, draggedItem);

    allItems.value = items;
  }
};

// Función para iniciar drag desde el botón grip
const startDragFromButton = (event: Event, index: number) => {
  const button = event.currentTarget as HTMLElement;
  const card = button.closest('[data-card-index]') as HTMLElement;

  if (card && import.meta.client) {
    card.draggable = true;
    card.classList.add('drag-ready');

    draggedIndex.value = index;
    isDragging.value = true;
  }
};

const endDragFromButton = (event: Event) => {
  const button = event.currentTarget as HTMLElement;
  const card = button.closest('[data-card-index]') as HTMLElement;

  if (card && import.meta.client) {
    card.draggable = false;
    card.classList.remove('drag-ready');
  }
};
const handleDragEnd = (event: DragEvent) => {
  isDragging.value = false;
  draggedIndex.value = -1;

  const target = event.target as HTMLElement;
  target.classList.remove('dragging');

  if (import.meta.client) {
    document.querySelectorAll('.drop-indicator').forEach((el) => {
      el.classList.remove('drop-indicator');
    });
  }
};

const navigateToAddProperties = async () => {
  await navigateTo('/add-properties');
};

onMounted(() => {
  if (import.meta.client) {
    document.addEventListener('mouseup', () => {
      const cards = document.querySelectorAll('[data-card-index]');
      cards.forEach((card) => {
        (card as HTMLElement).draggable = false;
        card.classList.remove('drag-ready');
      });
    });
  }
});

const navigateBack = async () => {
  await navigateTo('/tours-home');
};
</script>

<template>
  <section class="flex flex-col gap-6 pt-2">
    <div class="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-4">
      <div class="flex flex-col gap-3 xl:flex-row xl:items-center">
        <p class="text-3xl font-semibold">
          Nuevo recorrido
        </p>
        <UInput
          trailing-icon="i-tabler-pencil"
          placeholder="Nombre del recorrido"
          size="md"
          class="text-xl font-semibold max-w-sm"
        />
      </div>

      <UButton
        trailing-icon="i-lucide-plus"
        class="px-4 py-3 w-44 h-8 text-xs xl:w-48 xl:h-10 xl:text-sm"
        @click="navigateToAddProperties"
      >
        Agregar propiedad
      </UButton>
    </div>

    <!-- PARA SELECCIONAR CLIENTES: -->
    <div>
      <SelectClient />
    </div>
    <h3 class="text-lg font-normal mb-1 border-b-3 border-gray-200 w-fit">
      Propiedades del recorrido
    </h3>
    <!-- CARDS CON DRAG & DROP PARA NUXT: -->
    <div class="flex overflow-x-auto scroll-smooth scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 gap-8 pt-3">
      <div
        v-for="(item, index) in allItems"
        :key="`card-${item._id}`"
        :data-card-index="index"
        class="property-card w-80 shrink-0 transition-all duration-300 ease-in-out"
        :class="{
          'opacity-50 scale-95 rotate-1': isDragging && draggedIndex === index,
          'hover:shadow-lg hover:-translate-y-1': !isDragging,
        }"
        draggable="false"
        @dragstart="handleDragStart($event, index)"
        @dragend="handleDragEnd"
        @dragover="handleDragOver($event, index)"
        @dragleave="handleDragLeave"
        @drop="handleDrop($event, index)"
      >
        <UCard
          class="h-full border p-3 border-gray-200 hover:border-gray-300 transition-all duration-200"
          :items="item"
        >
          <template #header>
            <div class="relative flex justify-center items-center w-full h-32 bg-gradient-to-br from-gray-50 to-gray-100">
              <div class="absolute top-3 right-3 flex gap-2 z-20">
                <UButton
                  icon="i-lucide-trash-2"
                  size="md"
                  color="error"
                  variant="solid"
                  class="hover:bg-red-700"
                />

                <!-- BOTÓN GRIP PARA DRAG & DROP -->
                <UButton
                  icon="i-tabler-grip-horizontal"
                  size="md"
                  color="neutral"
                  variant="solid"
                  class="grip-handle cursor-grab hover:cursor-grab active:cursor-grabbing hover:bg-gray-700 bg-gray-500"
                  @mousedown="startDragFromButton($event, index)"
                  @mouseup="endDragFromButton($event)"
                  @mouseleave="endDragFromButton($event)"
                />
              </div>
              <div>
                <img
                  :src="item.imgUrl ?? '\images\propertie1.png'"
                  alt="Imagen de propiedad"
                  class="w-[400px] h-[160px]  object-cover rounded-lg"
                >
              </div>
            </div>
          </template>

          <!-- Info de la propiedad: -->
          <div class="space-y-2">
            <h3 class="text-xl font-semibold">
              {{ item.name }}
            </h3>

            <p class=" text-sm tracking-tight light:text-gray-500 dark:text-gray-500 whitespace-pre-wrap line-clamp-3 overflow-ellipsis">
              {{ item.description.replace(regex, '') }} <!-- para quitar espacios -->
            </p>
          </div>

          <!-- Info del recorrido: -->
          <div class="text-white border-t border-gray-200 mt-4 pt-4">
            <div class="flex items-center gap-2 mb-3">
              <p class="text-primary font-semibold">
                Información del recorrido
              </p>
              <UModal
                :close="{
                  color: 'neutral',
                  variant: 'ghost',
                  class: 'rounded-full',
                }"
              >
                <UButton
                  icon="i-lucide-pencil-line"
                  size="sm"
                  color="primary"
                  variant="soft"
                />

                <template #body>
                  <div class="p-4">
                    <UIcon
                      name="i-lucide-settings-2"
                      class="size-7 text-virture-500"
                    />
                    <div class="gap-1 my-4">
                      <p class="text-lg font-semibold">
                        Editar información de recorrido
                      </p>
                      <p class="text-sm text-gray-600">
                        Llene el siguiente formulario para completar la información del recorrido
                      </p>
                    </div>

                    <!-- inputs: -->
                    <div class="gap-5">
                      <div class="gap-2 mb-5">
                        <p class="text-sm font-medium">
                          Fecha
                        </p>
                        <UInput
                          trailing-icon="i-material-symbols-calendar-month-outline"
                          placeholder="dd/mm/aa"
                          size="md"
                          class="w-full"
                        />
                      </div>

                      <div class="gap-2 mb-5">
                        <p class="text-sm font-medium">
                          Hora
                        </p>
                        <UInput
                          trailing-icon="i-lucide-clock"
                          placeholder="Ingrese la hora..."
                          size="md"
                          class="w-full"
                        />
                      </div>

                      <div class="gap-2">
                        <p class="text-sm font-medium">
                          Ubicación
                        </p>
                        <UTextarea
                          size="xl"
                          class="w-full"
                          placeholder="Ingrese la ubicación..."
                        />
                      </div>
                    </div>

                    <!-- boton: -->
                    <div class="flex justify-center">
                      <UButton
                        label="Confirmar"
                        size="lg"
                        class="mt-6 rounded-md px-6 py-3 bg-primary-600 hover:bg-primary-700 transition-colors  w-full flex justify-center xl:text-s"
                      />
                    </div>
                  </div>
                </template>
              </UModal>
            </div>

            <div class="space-y-3">
              <div>
                <p class="text-sm font-semibold text-white">
                  Fecha/hora asignada
                </p>
                <p class="text-xs text-white">
                  {{ formatDateTime(item.createdAt) }}
                </p>
              </div>

              <div>
                <p class="text-sm font-semibold text-gray-700">
                  Ubicación
                </p>
                <p class="text-xs text-gray-600">
                  {{ item.location.address }}
                </p>
              </div>
            </div>
          </div>
        </UCard>
      </div>
    </div>

    <div class="flex justify-between items-center">
      <UButton
        label="Regresar"
        color="neutral"
        variant="outline"
        class="flex justify-center w-40 h-8 mb-2 mt-4 rounded-[6px] px-4 xl:w-44 xl:h-10"
        @click="navigateBack"
      />
      <UButton
        label="iniciar recorrido"
        class="flex justify-center w-40 h-8 mb-2 mt-4 rounded-[6px] px-4 xl:w-44 xl:h-10"
      />
    </div>
  </section>
</template>

<style scoped>
.property-card {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
              opacity 0.3s ease,
              box-shadow 0.3s ease;
}

.property-card.dragging {
  opacity: 0.6;
  transform: scale(0.98) rotate(2deg);
  z-index: 1000;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.property-card.drag-ready {
  cursor: grabbing !important;
  transform: scale(0.99);
}

.property-card.drop-indicator {
  transform: scale(1.03);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.4);
  border-radius: 12px;
}

.grip-handle {
  transition: all 0.2s ease;
}

.grip-handle:hover {
  transform: scale(1.1);
}

.grip-handle:active {
  transform: scale(0.95);
}

@keyframes dragStart {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(0.98) rotate(2deg);
  }
}

.property-card:hover:not(.dragging) {
  transform: translateY(-4px);
}

.scrollbar-thin::-webkit-scrollbar {
  height: 6px;
}

.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}

.scrollbar-thin::-webkit-scrollbar-thumb {
  background-color: #d1d5db;
  border-radius: 3px;
}

.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background-color: #9ca3af;
}
</style>
