<script setup lang="ts">
import type title from '../pages/tour/[title].vue';

defineProps({
  name: String,
  slug: String,
});
</script>

<template>
  <div>
    <UCard
      variant="soft"
      class="w-fit h-fit"
    >
      <template #default>
        <div class="flex flex-col gap-3 w-fit h-fit">
          <img
            class="w-[300px] h-full object-cover rounded-lg"
            src="\images\propertie1.png"
          >
          <div class="flex flex-col gap-4 h-fit">
            <!-- Tour  -->
            <h3 class=" md:text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
              {{ name }}
            </h3>
            <!-- User -->
            <div class="flex flex-row gap-3">
              <NuxtImg
                v-slot="{ src, isLoaded, imgAttrs }"
                src="https://placehold.co/40x40"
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
                  Usuario
                </h4>
                <h4 class="text-sm font-normal text-[#959595]">
                  correo
                </h4>
              </div>
            </div>
            <!-- Date -->
            <p class="text-sm">
              Creado el "12 de junio del 2005"
            </p>
            <NuxtLink
              :to="{ name: 'tour-title', params: { title: name } }"
              class="flex justify-center items-center text-white bg-purple-700 hover:bg-purple-800 focus:ring-3 focus:ring-purple-100 font-medium rounded-sm text-sm px-4 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
            >
              <span class="flex gap-2">
                <span>ver propiedades</span>
              </span>
            </NuxtLink>
          </div>
        </div>
      </template>
    </UCard>
  </div>
</template>
