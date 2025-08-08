<script setup lang="ts">
const feedback = ref('');
const selected = ref('');
// const open = ref(false);

const props = defineProps({
  modelValue: Boolean,
});

const emit = defineEmits(['next-step-button', 'update:modelValue']);

const open = ref(props.modelValue);
watch(() => props.modelValue, (val) => {
  open.value = val;
});
watch(open, (val) => {
  emit('update:modelValue', val);
});
const handleClick = () => {
  emit('next-step-button');
  // open.value = false;
};
</script>

<template>
  <UModal
    v-model:open="open"
    :title="'¡Compartenos tu experiencia!'"
    :description="'Nos interesa saber cómo te fue en tu visita a la propiedad'"
    :ui="{
      overlay: 'bg-gray-500/50',
    }"
  >
    <UButton
      class="px-4 w-fit h-10 text-sm"
      @click="handleClick"
    >
      <span class="flex gap-2 pl-3 pr-3">
        <span>siguiente</span>
      </span>
      <UIcon
        name="lucide:chevron-right"
        size="sm"
      />
    </UButton>
    <template #body>
      <!-- Íconos de satisfacción -->
      <div class="flex flex-col items-center gap-8 w-full">
        <div class="flex justify-around w-full max-w-xs">
          <!-- Botón satisfecho -->
          <button
            class="flex flex-col items-center gap-2 cursor-pointer"
            @click="selected = 'satisfecho'"
          >
            <span>
              <img
                src="/icons/satisfied.svg"
                :class="[selected === 'satisfecho' ? 'w-20 h-20 brightness-100' : 'w-14 h-14 grayscale']"
                alt="satisfied"
              >
            </span>
            <p
              class="text-xs"
              :class="selected === 'satisfecho' ? 'text-purple-600' : 'text-gray-400'"
            >
              Satisfecho
            </p>
          </button>

          <!-- Botón aceptable -->
          <button
            class="flex flex-col items-center gap-2 cursor-pointer"
            @click="selected = 'aceptable'"
          >
            <span>
              <img
                src="/icons/acceptable.svg"
                :class="[selected === 'aceptable' ? 'w-20 h-20 brightness-100 ' : 'w-14 h-14 grayscale']"
                alt="acceptable"
              >
            </span>
            <p
              class="text-xs"
              :class="selected === 'aceptable' ? 'text-purple-600' : 'text-gray-400'"
            >
              Aceptable
            </p>
          </button>

          <!-- Botón insatisfecho -->
          <button
            class="flex flex-col items-center gap-2 cursor-pointer ease-in-out duration-500"
            @click="selected = 'insatisfecho'"
          >
            <span>
              <img
                src="/icons/dissatisfied.svg"
                :class="[selected === 'insatisfecho' ? 'w-20 h-20 brightness-100' : 'w-14 h-14 grayscale']"
                alt="dissatisfied"
              >
            </span>
            <p
              class="text-xs"
              :class="selected === 'insatisfecho' ? 'text-purple-600' : 'text-gray-400'"
            >
              Insatisfecho
            </p>
          </button>
        </div>

        <!-- Comentario -->
        <textarea
          v-model="feedback"
          placeholder="En mi experiencia..."
          class="w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
          rows="3"
        />

        <!-- Botón -->
        <button
          class="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded-md w-full"
          @click="open = false; handleClick()"
        >
          Guardar
        </button>
      </div>
    </template>
  </UModal>
</template>

<style scoped>
.fade-zoom-enter-active,
.fade-zoom-leave-active {
  transition: all 0.3s ease;
}

.fade-zoom-enter-from,
.fade-zoom-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

.fade-zoom-enter-to,
.fade-zoom-leave-from {
  opacity: 1;
  transform: scale(1);
}
</style>
