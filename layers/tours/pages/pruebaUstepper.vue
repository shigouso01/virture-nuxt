<script setup>
import { ref } from 'vue';
// import ConfirmModal from '~/components/ConfirmModal.vue';
import Modal_feedback from '../components/Modal_feedback.vue';

const currentStep = ref(0);
const showModal = ref(false);

const steps = [
  { title: 'Inicio', description: 'Paso 1' },
  { title: 'Detalles', description: 'Paso 2' },
  { title: 'Confirmar', description: 'Paso 3' },
];

function handleConfirm() {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++;
  }
  showModal.value = false;
}
</script>

<template>
  <div class="flex flex-col gap-10 items-center">
    <UStepper
      v-model="currentStep"
      :items="steps"
      orientation="vertical"
      class="bg-amber-200"
    />

    <!-- button
      class="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      :disabled="currentStep >= steps.length - 1"
      @click="openModal"
    >
      Abrir modal de confirmación
    </button -->

    <Modal_feedback
      :show="showModal"

      @next-step-button="handleConfirm"
    />
  </div>
</template>
