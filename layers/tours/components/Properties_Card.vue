<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';
import { useConfirmDialog } from '@vueuse/core';
import ConfirmDialog from './ModalMessage.vue';
// import { button } from '#build/ui';

const showInfo = ref(false);

interface PropertyItem {
  id: number;
  title: string;
  ubication?: string;
  price?: string;
  date?: string;
  // image: string;
}

const props = defineProps<{
  item: PropertyItem;
  index: number;
  allItems: PropertyItem[];
}>();
const emit = defineEmits<{
  (e: 'update-items', value: PropertyItem[]): void;
}>();

interface DialogData {
  imagen: string;
  message: string;
  title: string;
}
const dates: DialogData = {
  imagen: 'icons/delete.svg',
  message: 'La propiedad ha sido eliminada correctamente',
  title: '¡Eliminado correctamente!',
};
const ValidationModal: DialogData = {
  imagen: 'icons/validation.svg',
  title: '¡Operación realizada con éxito!',
  message: 'gracias por su espera',

};
const {
  isRevealed, /* if the modal is visible */
  reveal,
  confirm,
  cancel,
} = useConfirmDialog();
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

  const items = [...(props.allItems)];

  if (
    draggedIndex.value === -1
    || draggedIndex.value === dropIndex
    || draggedIndex.value < 0
    || draggedIndex.value >= items.length
  ) return;

  const draggedItem = items[draggedIndex.value];
  items.splice(draggedIndex.value, 1);
  const newIndex = draggedIndex.value < dropIndex ? dropIndex - 1 : dropIndex;
  items.splice(newIndex, 0, draggedItem);
  emit('update-items', items);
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

/* const navigateToAddProperties = async () => {
  await navigateTo('/add-properties');
}; */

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

<template>
  <div class="flex flex-col md:flex-row">
    <div
      :key="`card-${item.id}`"
      :data-card-index="index"
      class="flex flex-row property-card w-6xl shrink-0 transition-all duration-300 ease-in-out"
      :class="{
        'opacity-50 scale-95 rotate-1': isDragging && draggedIndex === index,
        'hover:shadow-lg hover:-translate-y-1': !isDragging,
      }"
      draggable="true"
      @dragstart="handleDragStart($event, index)"
      @dragend="handleDragEnd"
      @dragover="handleDragOver($event, index)"
      @dragleave="handleDragLeave"
      @drop="handleDrop($event, index)"
    >
      <div class="flex items-center justify-end">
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
      <UCard
        variant="soft"
        class="w-full max-w-max mx-6"
      >
        <template #default>
          <div class="grid md:grid-cols-3 gap-3 w-full">
            <img
              class="w-100 h-full object-cover rounded-lg"
              src="\images\propertie1.png"
            >
            <div class="flex flex-col gap-2">
              <span class="w-fit font-medium inline-flex items-center cursor-pointer text-xs px-2 py-1 rounded-md bg-primary/10 text-primary ring ring-inset ring-primary/25">
                <span class="truncate" />
                Rentas
              </span>

              <h3 class=" md:text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                {{ item.title }}
              </h3>
              <p class="mb-1 text-sm">
                Playa del Carmen, Quintana Roo
              </p>
              <h3 class=" md:text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                {{ item.price }}
              </h3>
            </div>

            <div class="w-full max-w-2xl mx-auto border-l-2 pl-2 md:pl-3 border-gray-200 dark:border-gray-700">
              <h3
                class="text-lg pb-2 font-semibold cursor-pointer md:cursor-default hover:text-[var(--color-virture)] md:hover:text-[var(--color-virture-400)] light:text-[var(--color-primary)] dark:text-[var(--color-virture-400)]"
                @click="showInfo = !showInfo"
              >
                Información del recorrido
              </h3>

              <div
                v-show="showInfo"
                class="block md:hidden transition-all duration-300 ease-in-out"
              >
                <slot-content />
              </div>

              <div class="hidden md:block">
                <slot-content />
              </div>
            </div>
          </div>
        </template>
      </UCard>
      <div class="flex items-start justify-end">
        <UButton
          type="button"
          class="rounded-full p-2 bg-white shadow-md  hover:bg-[var(--color-virture-50)]"
          @click="reveal()"
        >
          <UIcon
            name="lucide:trash-2"
            class="text-red-500 cursor-pointer w-5 h-5"
          />
        </UButton>
      </div>
    </div>

    <!-- Modal -->
    <ConfirmDialog
      :title="ValidationModal.title"
      :message="ValidationModal.message"
      :revealed="isRevealed"
      :image="ValidationModal.imagen"
      @confirm="confirm"
      @cancel="cancel"
    />
    <ConfirmDialog
      :title="dates.title"
      :message="dates.message"
      :revealed="isRevealed"
      :image="dates.imagen"
      @confirm="confirm"
      @cancel="cancel"
    />
  </div>
</template>
