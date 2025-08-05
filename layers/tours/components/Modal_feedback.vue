<script setup lang="ts">
defineProps<{

  revealed: boolean;
}>();

const feedback = ref('');
const selected = ref('');
</script>

<template>
  <div
    v-if="revealed"
    class="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
  >
    <Transition
      name="fade-zoom"
      appear
    >
      <UModal
        :title="'Compártenos tu experiencia'"
        :width="'max-w-md'"
        :closeable="true"
        class="bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-sm w-full p-6 text-center space-y-4"
      >
        <p class="text-sm text-gray-500 dark:text-gray-400">
          Nos interesa saber cómo te fue en tu visita a la propiedad
        </p>

        <!-- Íconos de satisfacción -->
        <div class="flex flex-col items-center gap-4 w-full">
          <div class="flex justify-around w-full max-w-xs">
            <!-- Botón satisfecho -->
            <button
              class="flex flex-col items-center gap-2"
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
              class="flex flex-col items-center gap-2"
              @click="selected = 'aceptable'"
            >
              <span>
                <img
                  src="/icons/acceptable.svg"
                  :class="[selected === 'aceptable' ? 'w-20 h-20 brightness-100' : 'w-14 h-14 grayscale']"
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
              class="flex flex-col items-center gap-2"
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
          @click="console.log({ selected, feedback })"
        >
          Guardar
        </button>

        <h2>ola</h2>
      </UModal>
    </Transition>
  </div>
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
