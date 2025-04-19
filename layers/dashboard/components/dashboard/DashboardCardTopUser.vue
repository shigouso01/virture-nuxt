<script setup lang="ts">
interface Props {
  image: string;
  name: string;
  label: string;
  category: string;
}
defineProps<Props>();
</script>

<template>
  <UCard
    class="p-7"
    :ui="{ body: 'p-0 sm:p-0' }"
  >
    <div class="flex justify-between">
      <div
        class="mb-8"
      >
        <img
          :src="image"
          class="size-16 rounded-full"
        >
      </div>
      <p class="font-semibold text-warning-400 text-sm">
        {{ category }}
      </p>
    </div>
    <div>
      <h5 class="font-semibold">
        {{ name }}
      </h5>
      <div class="text-sm mt-1">
        {{ label }}
      </div>
    </div>
  </UCard>
</template>
