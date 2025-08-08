<script setup lang="ts">
const emit = defineEmits<{
  (e: 'confirm' | 'cancel'): void;
}>();
defineProps<{
  image: string;
  title: string;
  message: string;
  revealed: boolean;

}>();
function confirm() {
  emit('confirm');
}

function cancel() {
  emit('cancel');
}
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
      <div class="bg-white text-center dark:bg-gray-800 md:ml-12 md:mr-12 ml-15 mr-15 p-8 rounded-lg shadow-lg max-w-sm w-full flex flex-col items-center gap-4">
        <img
          class="md:h-25 md:w-25 w-22 h-22"
          :src="image"
        >
        <h3 class="text-xl font-semibold text-gray-800 dark:text-white">
          {{ title }}
        </h3>
        <p class="mb-1 text-xs">
          {{ message }}
        </p>
        <div class="flex justify-center gap-6">
          <UButton
            class="px-10"
            color="primary"
            variant="soft"
            @click="cancel"
          >
            Cancelar
          </UButton>
          <UButton
            class="px-10"
            to="/generalModule"
            color="primary"
            @click="confirm"
          >
            Confirmar
          </UButton>
        </div>
      </div>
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
