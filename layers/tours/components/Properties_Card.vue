<script setup lang="ts">
import { ref } from 'vue';
import type { Property } from '~/layers/properties/types/properties';
// import { button } from '#build/ui';

const showInfo = ref(false);

const data = defineProps<{
  item: Property;
  index?: number;
  allItems?: Property[];
}>();
console.log('data', data.item);
const regex = /(<([^>]+)>)/gi;
</script>

<template>
  <div class="flex flex-col md:flex-row">
    <div>
      <UCard
        variant="soft"
        class="w-full max-w-max mx-6"
      >
        <template #default>
          <div class="grid md:grid-cols-3 gap-3 w-fit">
            <img
              class="object-cover rounded-lg aspect-video"
              :src=" data.item.imgUrl ?? '\images\propertie1.png'"
            >
            <div class="flex w-full flex-col gap-2">
              <span class="w-fit font-medium inline-flex items-center cursor-pointer text-xs px-2 py-1 rounded-md bg-primary/10 text-primary ring ring-inset ring-primary/25">
                <span class="truncate" />
                {{ data.item.propertyType }}
              </span>

              <h3 class=" md:text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                {{ data.item.name }}
              </h3>

              <h3 class=" text-sm tracking-tight text-gray-500 dark:text-white whitespace-pre-wrap line-clamp-3 overflow-ellipsis">
                {{ data.item.description.replace(regex, '') }} <!---->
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
                <slot />
              </div>

              <div class="hidden md:block">
                <slot />
              </div>
            </div>
          </div>
        </template>
      </UCard>
    </div>
  </div>
</template>
