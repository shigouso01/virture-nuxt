<script setup lang="ts">
import { useConfirmDialog } from '@vueuse/core';
import { ref } from 'vue';
import ConfirmDialog from './ModalMessage.vue';
// import { button } from '#build/ui';

const showInfo = ref(false);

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
</script>

<template>
  <div class="flex items-center justify-end">
    <button class="cursor-grab">
      <UIcon
        name="grommet-icons:drag"
        class="w-6 h-7 text-[#959595] rotate-90"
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
            Aldea coba
          </h3>
          <p class="mb-1 text-sm">
            Playa del Carmen, Quintana Roo
          </p>
          <h3 class=" md:text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
            $250,000 a $ 420,000 USD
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
  <!-- Modal / -->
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
</template>
