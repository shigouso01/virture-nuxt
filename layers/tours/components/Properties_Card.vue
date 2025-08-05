<script setup lang="ts">
import { ref } from 'vue';
// import { button } from '#build/ui';

const showInfo = ref(false);

interface PropertyItem {
  id: number;
  title: string;
  price?: string;
  // image: string;
}
const data = defineProps<{
  item: PropertyItem;
  index?: number;
  allItems?: PropertyItem[];
}>();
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
              class="w-100 h-full object-cover rounded-lg"
              src="\images\propertie1.png"
            >
            <div class="flex w-full flex-col gap-2">
              <span class="w-fit font-medium inline-flex items-center cursor-pointer text-xs px-2 py-1 rounded-md bg-primary/10 text-primary ring ring-inset ring-primary/25">
                <span class="truncate" />
                Rentas
              </span>

              <h3 class=" md:text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                {{ data.item.title }}
              </h3>

              <h3 class=" md:text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                {{ data.item.price }}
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
