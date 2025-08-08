<template>
  <div v-if="status !=='success'">
    <loadingTour
      :image="loading.image"
      :revealed="loading.revealed"
    />
  </div>
  <div
    v-else
    class="flex flex-col gap-1"
  >
    <div class="flex justify-between items-center  pr-4">
      <h2 class="text-xl md:text-3xl font-semibold mb-1">
        Recorrido general
      </h2>
      <UButton
        class=" text-white bg-purple-700 hover:bg-purple-800 focus:ring-3 focus:ring-purple-100 font-medium rounded-sm text-sm px-4 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
        @click="navigateBack"
      >
        <span class="flex items-center gap-2">
          <span>iniciar carousel</span>
        </span>
      </UButton>
    </div>
    <div class="w-full max-w-80 p-2 flex-col flex gap-2 border-b-2 mb-3 border-b-neutral-400">
      <h3 class="text-lg font-normal mb-1">
        Prospecto
      </h3>
      <div class="flex flex-row gap-3">
        <NuxtImg
          v-slot="{ src, isLoaded, imgAttrs }"
          src="https://spike-nuxtjs-pro-main.netlify.app/images/profile/user3.jpg"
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
            {{ tour?.leadId?.name }}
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
        class=" text-white bg-purple-700 hover:bg-purple-800 focus:ring-3 focus:ring-purple-100 font-medium rounded-sm text-sm px-4 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
        @click="() => navigateBack"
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
    <div class="max-h-[300px] overflow-y-auto overflow-x-hidden pr-2 scrollbar-thin">
      <div class="flex flex-col gap-4">
        <div
          v-for="(item, index) in allItems"
          :key="`${item.id}-${index}`"
          :data-card-index="index"
          class="property-card w-full shrink-0 transition-all duration-300 ease-in-out"
          draggable="false"
          @dragstart="handleDragStart($event, index)"
          @dragend="handleDragEnd"
          @dragover="handleDragOver($event, index)"
          @dragleave="handleDragLeave"
          @drop="handleDrop($event, index)"
        >
          <div class="flex flex-row items-start gap-1">
            <div class="py-24">
              <button
                type="button"
                draggable="false"
                class="flex items-center justify-center cursor-grab border-2 border-transparent focus:border-[var(--color-primary)] hover:border-[var(--color-primary)] rounded transition-all duration-300 outline-none"
                @mousedown="startDragFromButton($event, index)"
                @mouseup="endDragFromButton($event)"
                @mouseleave="endDragFromButton($event)"
              >
                <UIcon
                  name="grommet-icons:drag"
                  class="p-4 m-0.5 w-6 h-7 text-[#959595] rotate-90"
                />
              </button>
            </div>

            <Properties_Card
              :key="`${item.id}-${index}`"
              :item="item"
              :index="index"
              :all-items="allItems"
            >
              <div class="w-fit flex flex-col gap-2">
                <div>
                  <h3 class="text-lg font-semibold dark:text-white">
                    Fecha/hora asignada
                  </h3>
                  <p class="break-words text-sm mb-1 tracking-tight text-gray-900 dark:text-white">
                    {{ formatDateTime(item.updatedAt) }}
                  </p>
                </div>
                <div>
                  <h3 class="text-lg font-semibold dark:text-white">
                    Ubicación
                  </h3>
                  <p class="break-words text-sm mb-1 tracking-tight text-gray-900 dark:text-white">
                    {{ item.location.address }}
                  </p>
                </div>
              </div>
            </Properties_Card>
            <div class="flex flex-col items-start gap-3 justify-end">
              <UButton
                type="button"
                class="rounded-full p-2 bg-white shadow-md hover:bg-[var(--color-virture-50)]"
                @click="dialogDelete.reveal()"
              >
                <UIcon
                  name="lucide:trash-2"
                  class="text-red-500 cursor-pointer w-5 h-5"
                />
              </UButton>
              <UButton
                type="button"
                class="rounded-full p-2 bg-white shadow-md hover:bg-[var(--color-virture-50)]"
                @click="dialogValidate.reveal()"
              >
                <UIcon
                  name="lucide:edit-2"
                  class="text-primary cursor-pointer w-5 h-5"
                />
              </UButton>
            </div>
          </div>
        </div>
        <!-- Modal advertencia de eliminar -->
        <ModalDelete
          :title="alertDelete.title"
          :message="alertDelete.message"
          :revealed="dialogDelete.isRevealed.value"
          :image="alertDelete.imagen"
          @confirm="dialogDelete.confirm"
          @cancel="dialogDelete.cancel"
        />
        <AlertModal
          :title="alertValidate.title"
          :message="alertValidate.message"
          :revealed="dialogValidate.isRevealed.value"
          :image="alertValidate.imagen"
          @cancel="dialogValidate.cancel"
        />
      </div>
    </div>
    <UButton
      label="Regresar"
      color="neutral"
      variant="outline"
      class="flex justify-center w-40 h-8 mb-2 mt-4 rounded-[6px] px-4 xl:w-44 xl:h-10"
      @click="navigateToNew"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, resolveComponent } from 'vue';
import { useConfirmDialog } from '@vueuse/core';
import type { DropdownMenuItem } from '@nuxt/ui';
import { useToursStore } from '../../composable/tours';
import loadingTour from '../../components/loadingTourHome.vue';
import ModalDelete from '../../components/ModalMessage.vue';
import { useTourDetail } from '../../composable/UseTourDetail';
// import ModalModificar from '../components/ModalModificar.vue';

const route = useRoute();
// console.log('id desde general' + route.params.id);

const toursStore = useToursStore();
const { tour, status } = useTourDetail(route.params.id as string);
const navigateToNew = async () => {
  await navigateTo('/tours-home');
};
const navigateBack = async () => {
  await navigateTo('tourCarousel/'); // si lo pones al final el slash lo complementa
};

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

interface loadingProps {
  image: string;
  revealed: boolean;
}
const loading: loadingProps = {
  image: '/icons/satisfied.svg',
  revealed: true,
};
interface DialogData {
  imagen: string;
  message: string;
  title: string;
}
const alertDelete: DialogData = {
  imagen: '/icons/delete.svg',
  message: 'Estos cambios no se pueden deshacer',
  title: '¿Estás seguro de que deseas eliminar esta propiedad?',
};
/* const alertValidate: DialogData = {
  imagen: '/icons/validation.svg',
  title: '¡Operación realizada con éxito!',
  message: 'gracias por su espera',

}; */

const alertValidate: DialogData = {
  imagen: '/icons/edit.svg',
  title: '¡Editado correctamente!',
  message: 'Los cambios se guardaron con éxito',

};
const dialogDelete = useConfirmDialog();
const dialogValidate = useConfirmDialog();

const allItems = computed({
  get: () => tour?.value?.propertiesData.map(p => ({ ...p, ...p.property })) ?? [],
  set: (value) => {
    if (!tour.value) return;
    tour.value.propertiesData = value;
  },
});

/* const navigateBack = async (id: string) => {
  await navigateTo(`/tourCarousel/${id}`);
}; */
toursStore.getTours();
/* function updateItems(newItems: PropertyItem[]) {
  allItems.value = newItems; // Actualiza el ref correctamente
} */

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
    const titleA = a.name?.toLocaleLowerCase() ?? '';
    const titleB = b.name?.toLowerCase() ?? '';

    if (orden === 'az') {
      return titleA.localeCompare(titleB);
    }
    else {
      return titleB.localeCompare(titleA);
    }
  });
};
/* uso de drag */
const draggedIndex = ref<number>(-1);
const isDragging = ref<boolean>(false);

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
</script>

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
