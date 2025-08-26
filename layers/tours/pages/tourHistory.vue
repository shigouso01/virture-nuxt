<template>
  <section class="flex flex-col gap-6 pt-2">
    <div class="mb-4 flex  justify-between gap-1">
      <div class="flex flex-col w-full">
        <h2 class="text-xl md:text-3xl font-semibold mb-1">
          Historial de recorridos
        </h2>
        <h3 class="md:text-lg  text-sm w-fit font-normal mb-1">
          Consulta aqui todos los recorridos finalizados
        </h3>
      </div>
      <UInput
        v-model="search"
        variant="outline"
        placeholder="Buscar..."
        class="w-52 h-8 xl:w-64 xl:h-10"
      >
        <template #leading>
          <UIcon
            name="fluent-mdl2:search"
            class="text-[#959595] w-5 h-5 ml-0.5"
          />
        </template>
      </UInput>
    </div>
    <div class="mb-3 flex flex-col gap-4">
      <UDropdownMenu
        arrow
        :items="options"
        :ui="{ content: 'w-48' }"
        width="24"
        class="w-fit"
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
    </div>
    <div class="w-full max-w-screen">
      <UCarousel
        v-slot="{ item }"
        class="mr-8 ml-8"
        loop
        dots
        arrows
        :items="filteredItems"
        :ui="{
          item: ' max-w-auto min-w-auto basis-1/4 shrink-0 gap-2',
        }"
      >
        <UCard
          variant="soft"
          class="w-[350px] h-full border-2 border-white/50 hover:border-white/90 ease-in-out transition-all"
        >
          <template #default>
            <div class=" flex flex-col gap-4 w-full h-fit">
              <img
                class="w-[250px] h-full object-cover rounded-lg"
                src="https://spike-nuxtjs-pro-main.netlify.app/images/backgrounds/man-working-on-laptop.png"
              >
              <!-- Tour  -->
              <h3 class="w-fit md:text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                {{ item.title }}
              </h3>
              <!-- User -->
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
                    {{ item.leadId?.name|| 'Nombre del usuario' }}
                  </h4>
                  <h4 class="text-sm font-normal text-[#959595]">
                    {{ item.leadId.name || 'el correo' }}
                  </h4>
                </div>
              </div>
              <!-- Date -->
              <p class="text-sm">
                Creado el {{ formatDate(item.createdAt) || 'no tiene fecha' }}
              </p>
              <NuxtLink
                :to="{ name: 'title-propertie', params: { title: item.title } }"
                class="flex justify-center items-center text-white bg-purple-700 hover:bg-purple-800 focus:ring-3 focus:ring-purple-100 font-medium rounded-sm text-sm px-4 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
              >
                <span class="flex gap-2">
                  <span>ver propiedades</span>
                </span>
              </NuxtLink>
            </div>
          </template>
        </UCard>
      </UCarousel>
    </div>
    <UButton
      label="Regresar"
      color="neutral"
      variant="outline"
      class="flex justify-center w-40 h-8 mb-2 mt-8 rounded-[6px] px-4 xl:w-44 xl:h-10"
      @click="navigateToNew"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, resolveComponent } from 'vue';
import type { DropdownMenuItem } from '@nuxt/ui';
import { useToursStore } from '../composables/tours';
import { UIcon } from '#components';

const toursStore = useToursStore();
// Visita%20Guiada%20a%20Propiedades%20Destacadas/propertie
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

const navigateToNew = async () => {
  await navigateTo('/tours-home');
};
definePageMeta({
  auth: false,
});
//             :to="{ name: 'id-title', params: { _id: item._id, title: item.title } }"

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
/* const cards = ref([
  { id: 1,
    title: 'Aldea coba I' },
  { id: 2,
    title: 'Aldea coba II' },
  { id: 3,
    title: 'Aldea coba III' },
  { id: 4,
    title: 'Aldea Cina' },
  { id: 5,
    title: 'Casa blanca I' },
  { id: 6,
    title: 'Aldea coba IV' },
]);
*/
const UDropdownMenu = resolveComponent('UDropdownMenu');

const options = ref<DropdownMenuItem[]>([
  {
    label: 'A-Z',
  },
  {
    label: 'Z-A',
  },
]);
const search = ref('');

/* const filteredItems = computed(() =>
  cards.value.filter(ItemCard =>
    ItemCard.title.toLowerCase().includes(search.value.toLowerCase()),
  ),
); */

/* const navigateToNewYour = async () => {
  await navigateTo('/newtour');
}; */
</script>
