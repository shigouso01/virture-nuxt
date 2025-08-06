<script setup lang="ts">
// import { useConfirmDialog } from '@vueuse/core';
import { useToursStore } from '../composable/tours';
import loadingTour from '../components/loadingTourHome.vue';

// const route = useRoute();
const toursStore = useToursStore();
// const { status } = useTourDetail(route.params.id as string);

const search = ref('');

// Esperando carga de datos
onMounted(async () => {
  await toursStore.getTours();
});
const filteredItems = computed(() => {
  const tours = toursStore.tours;
  if (!Array.isArray(tours)) return [];

  return tours.filter(t =>
    t._id?.toLowerCase().includes(search.value.toLowerCase()),
  );
});
// const _id = filteredItems.value.map(item => item._id);
/* const filteredItems = computed(() =>
  toursStore.tours.filter(t => t.name?.toLowerCase().includes(search.value.toLowerCase()),
  ),

); */

const navigateToNewYour = async () => {
  await navigateTo('/new-tour');
};

const navigateToGeneral = async (id: string) => {
  await navigateTo(`/${id}/generalModule`);
};

// toursStore.getTours();

interface loadingProps {
  image: string;
  revealed: boolean;
}
const loading: loadingProps = {
  image: '/icons/satisfied.svg',
  revealed: true,
};
// const DialogLoading = useConfirmDialog();
</script>

<template>
  <div v-if="toursStore.status !=='success'">
    <loadingTour
      :image="loading.image"
      :revealed="loading.revealed"
    />
  </div>

  <section
    v-else
    class="flex flex-col gap-6 p-6"
  >
    <div class="flex justify-between items-center">
      <p class="text-2xl font-semibold xl:text-3xl">
        Tus recorridos
      </p>
      <UButton
        trailing-icon="i-lucide-plus"
        class="text-xs w-36 h-8 px-4 py-3 flex justify-center xl:text-sm xl:w-44 xl:h-10"
        @click="navigateToNewYour"
      >
        Crear recorrido
      </UButton>
    </div>

    <div class="mt-14 mb-4 xl:mt-8">
      <UInput
        v-model="search"
        icon="i-lucide-search"
        variant="outline"
        placeholder="Buscar..."
        class="w-52 h-8 xl:w-64 xl:h-10"
      />
    </div>

    <div>
      <UCarousel
        v-slot="{ item }"
        loop
        dots
        arrows
        :items="filteredItems"
        :ui="{
          item: 'min-w-auto max-w-auto  basis-1/3 shrink-0 gap-2',
        }"
      >
        <UCard class="h-full border border-gray-200 hover:border-gray-300 transition-all duration-200">
          <template #header>
            <div class="relative flex justify-center items-center w-full h-32 bg-gradient-to-br from-gray-50 to-gray-100">
              <img
                src="https://spike-nuxtjs-pro-main.netlify.app/images/backgrounds/man-working-on-laptop.png"
                class="w-full h-full object-cover rounded-lg shadow-sm pointer-events-none"
                alt="Imagen de propiedad"
              >
            </div>
          </template>

          <div>
            <h3 class="text-base font-semibold">
              {{ item.title }}
            </h3>
          </div>

          <div class="flex items-center gap-2 mt-4">
            <div class="w-8 h-8 rounded-full overflow-hidden">
              <img
                src="https://spike-nuxtjs-pro-main.netlify.app/images/profile/user3.jpg"
                alt="foto de perfil"
                class="w-full h-full object-cover"
              >
            </div>

            <div>
              <p class="text-sm font-medium">
                {{ item.leadId?.name || 'Nombre del usuario' }}
              </p>
              <p class="text-(--ui-text-muted) text-xs">
                correo@email.com
              </p>
            </div>
          </div>

          <template #footer>
            <div class="flex justify-center">
              <UButton
                label="Ir a la vista general"
                size="lg"
                class="mb-2 mt-4 rounded-[6px] px-4 w-full justify-center"
                @click="() => navigateToGeneral(item._id)"
              />
            </div>
          </template>
        </UCard>
      </UCarousel>
    </div>
  </section>
</template>
