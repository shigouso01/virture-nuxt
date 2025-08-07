<template>
  <div v-if="status !== 'success'">
    cargando...
  </div>
  <div
    v-else
    class="flex-col flex gap-5 p-5"
  >
    <div class="flex md:justify-between md:flex-row flex-col gap-3">
      <h2 class="text-xl md:text-3xl font-semibold mb-1">
        Inicio del recorrido
      </h2>
      <UButton
        class="h-fit w-fit text-white bg-purple-700 hover:bg-purple-800 focus:ring-3 focus:ring-purple-100 font-medium rounded-md text-sm md:px-5 md:py-2.5 mb-1 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
        @click="dialogExit.reveal()"
      >
        <span class="flex items-center gap-2">
          <span>ir a recorrido general</span>

        </span>
      </UButton>
    </div>
    <div class="grid md:grid-cols-3 gap-10">
      <div class="w-fit h-[300px] md:h-[530px] overflow-auto md:overflow-y-auto rounded-lg p-3 gap-6">
        <UStepper
          v-model="currentStep"
          class="w-full"
          size="md"
          orientation="vertical"
          :items="tour?.propertiesData.map((p, index) => ({ //el '?' en caso de que sea null no ejecuta la siguiente funcion
            title: p.property.name,
            description: p.property.location.address,
            icon: 'lucide:home',
            variant: index === currentStep ? 'primary' : undefined, // Color solo para el actual
            completed: index < currentStep, // Mark the first step as completed
          })) ?? []"
        />
      </div>

      <!-- ficha propiedad -->
      <div>
        <UCard
          v-if="currentProperty"
          class="w-full"
        >
          <template #default>
            <div class="grid md:grid-row-3 gap-3">
              <img
                class="w-100 h-50 object-cover rounded-lg"
                :src="currentProperty.property.imgUrl"
              >

              <div class="flex flex-col gap-2">
                <span class="w-fit font-medium inline-flex items-center cursor-pointer text-xs px-2 py-1 rounded-md bg-primary/10 text-primary ring ring-inset ring-primary/25">
                  <span class="truncate" />
                  {{ currentProperty.property.status }}
                </span>

                <h3 class=" md:text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                  {{ currentProperty.property.name }}
                </h3>
                <h3 class=" text-sm tracking-tight text-gray-500 dark:text-white whitespace-pre-wrap line-clamp-3 overflow-ellipsis">
                  {{ currentProperty.property.description.replace(regex, '') }}
                </h3>
              </div>

              <div class="border-t-2 border-gray-200 w-full max-w-2xl mx-auto dark:border-gray-700">
                <h3
                  class="text-lg pb-2 font-semibold cursor-pointer md:hover:text-[var(--color-virture)] hover:text-[var(--color-virture-400)] light:text-[var(--color-primary)] dark:text-[var(--color-virture-400)]"
                  @click="showInfo = !showInfo"
                >
                  Información del recorrido
                </h3>

                <div
                  v-show="showInfo"
                  class="block md:hidden transition-all duration-300 ease-in-out"
                >
                  <div>
                    <h3 class="text-lg font-semibold dark:text-white">
                      Fecha/hora asignada
                    </h3>
                    <p class="break-words text-sm mb-1 tracking-tight text-gray-900 dark:text-white">
                      {{ currentProperty.updatedAt }}
                    </p>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold dark:text-white">
                      Ubicación
                    </h3>
                    <p class="break-words text-sm mb-1 tracking-tight text-gray-900 dark:text-white">
                      {{ currentProperty.property.location.address }}
                    </p>
                  </div>
                </div>

                <div class="hidden md:block">
                  <div>
                    <h3 class="text-lg font-semibold dark:text-white">
                      Fecha/hora asignada
                    </h3>
                    <p class="break-words text-sm mb-1 tracking-tight text-gray-900 dark:text-white">
                      {{ tour?.propertiesData[currentStep]?.updatedAt }}
                    </p>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold dark:text-white">
                      Ubicación
                    </h3>
                    <p class="break-words text-sm mb-1 tracking-tight text-gray-900 dark:text-white">
                      {{ tour?.propertiesData[currentStep]?.property.location.address }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </UCard>
      </div>
      <!-- Api Google Maps -->
      <div class="h-full flex flex-col justify-center">
        <div class="w-full h-[400px] rounded-lg overflow-hidden">
          <GMapMap
            :center="{ lat: 20.6296, lng: -87.0739 }"
            :zoom="14"
            style="width: 100%; height: 400px"
          >
            <GMapMarker :position="{ lat: 20.6296, lng: -87.0739 }" />
          </GMapMap>
        </div>
      </div>
      <!-- Botones siguiente y finalizar -->
    </div>
    <div class="flex flex-col items-center justify-center w-full gap-1">
      <Modal_feedback
        v-model="showFeedbackModal"
        @next-step-button="goToNextStep"
      />
      <div
        class="relative text-[var(--color-virture-500)] py-1.5 px-3 bg-transparent rounded-2xl cursor-pointer group"
        @click="dialogExit.reveal()"
      >
        <span class="relative z-10">finalizar recorrido</span>

        <span
          class="absolute left-0 bottom-0 h-[2px] w-0 bg-[var(--color-virture-500)] transition-all duration-300 group-hover:w-full"
        />
      </div>
      <UButton
        class="relative text-[var(--color-virture-500)] py-1.5 px-3 bg-transparent rounded-2xl cursor-pointer group"
        to="/pruebaUstepper"
      >
        <span class="relative z-10">finalizar recorrido</span>

        <span
          class="absolute left-0 bottom-0 h-[2px] w-0 bg-[var(--color-virture-500)] transition-all duration-300 group-hover:w-full"
        />
      </UButton>
    </div>
    <!-- ModalVerification / -->
    <ConfirmDialog
      :title="exit.title"
      :message="exit.message"
      :revealed="dialogExit.isRevealed.value"
      :image="exit.imagen"
      @confirm="dialogExit.confirm"
      @cancel="dialogExit.cancel"
    />
    <DialogFinish
      :title="finishTour.title"
      :revealed="dialogFinish.isRevealed.value"
      :image="finishTour.imagen"
      @confirm="dialogFinish.confirm"
    />
  </div>
</template>

<script setup lang="ts">
import { useConfirmDialog } from '@vueuse/core';
import ConfirmDialog from '../../components/ModalMessage.vue';
import DialogFinish from '../../components/Modal_finish.vue';
// import { UseProperties } from '../../utils/UseProperties';
import Modal_feedback from '../../components/Modal_feedback.vue';
import { useTourDetail } from '../../composable/UseTourDetail';
// import { useToursStore } from '../composable/tours';
// import { PropertyStatus } from '~/layers/properties/types/properties';

const regex = /(<([^>]+)>)/gi;
// const properties = ref(UseProperties);
// import AcceptableIcon from '~/assets/icons/finish-tour.svg';

// const toursStore = useToursStore();
const route = useRoute();
const { tour, status } = useTourDetail(route.params.id as string);

interface DialogData {
  imagen: string;
  message: string;
  title: string;
}
interface DialogDataFinish {
  imagen: string;
  title: string;
}
definePageMeta({
  auth: false,
});

const exit: DialogData = {
  imagen: '/icons/exit-tour.svg',
  message: 'Su recorrido finalizará una vez que continue esta acción',
  title: '¿Estás seguro?',
};
const finishTour: DialogDataFinish = {
  imagen: '/icons/finish-tour.svg',
  title: 'Recorrido finalizado',
};
const showFeedbackModal = ref(false);
const showInfo = ref(false);
const dialogExit = useConfirmDialog();
const dialogFinish = useConfirmDialog();

const currentStep = ref(0);
// const currentStepIndex = ref(0);

const goToNextStep = () => {
  if (
    tour.value
    && Array.isArray(tour.value.propertiesData)
    && currentStep.value < tour.value.propertiesData.length - 1
  ) {
    currentStep.value++;
  }
};
const currentProperty = computed(() => {
  if (!tour.value) return null;
  return tour.value.propertiesData[currentStep.value];
});
</script>
