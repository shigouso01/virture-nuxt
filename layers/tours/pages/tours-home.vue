<script setup lang="ts">
import { useToursStore } from '../composables/tours';
import loadingTour from '../components/loadingTourHome.vue';

// const route = useRoute();
const search = ref('');
const toursStore = useToursStore();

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

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
const navigateToNewTour = async (id: string) => {
  await navigateTo(`/${id}/new-tour`);
};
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
    class="flex flex-col gap-6 pt-2"
  >
    <div class="flex justify-between items-center">
      <p class="text-2xl font-semibold xl:text-3xl">
        Tus recorridos
      </p>
      <UButton
        trailing-icon="i-lucide-plus"
        class="text-xs w-36 h-8 px-4 py-3 flex justify-center xl:text-sm xl:w-44 xl:h-10"
        @click="() => navigateToNewTour(filteredItems[0]._id)"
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
    <UButton
      class="text-xs w-36 h-8 px-4 py-3 flex justify-center xl:text-sm xl:w-44 xl:h-10"
      :disabled="filteredItems.length === 0"
      :to="'/tourHistory'"
      label="ir a historial"
    />

    <div>
      <UCarousel
        v-slot="{ item }"
        loop
        dots
        arrows
        :items="filteredItems"
        :ui="{
          item: 'min-w-auto max-w-auto basis-1/4 shrink-0 gap-2',
        }"
      >
        <UCard class="h-full w-[350px] border border-gray-200 hover:border-gray-300 transition-all duration-200">
          <template #header>
            <div class="relative flex justify-center items-center w-full h-32 bg-gradient-to-br from-gray-50 to-gray-100">
              <img
                src="https://spike-nuxtjs-pro-main.netlify.app/images/backgrounds/man-working-on-laptop.png"
                class="w-full h-full object-cover rounded-lg shadow-sm pointer-events-none"
                alt="Imagen de propiedad"
              >
            </div>
          </template>

          <div class="flex flex-col gap-3">
            <h3 class="text-base font-semibold">
              {{ item.title }}
            </h3>

            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full overflow-hidden">
                <img
                  src="https://spike-nuxtjs-pro-main.netlify.app/images/profile/user3.jpg"
                  alt="foto de perfil"
                  class="w-full h-full object-cover"
                >
              </div>

              <div>
                <p class="text-sm font-medium">
                  {{ item.leadId?.name || '' }}
                </p>
                <p class="text-(--ui-text-muted) text-xs">
                  {{ item.leadId?.email || 'susanaRamirez30@gmail.com' }}
                </p>
              </div>
            </div>
            <p class=" text-sm">
              Creado el {{ formatDate(item.createdAt) || 'Fecha creada' }}
            </p>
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
