<script setup lang="ts">
const props = defineProps<{
  class?: string;
}>();
const colorMode = useColorMode();

const isDark = computed({
  get() {
    return colorMode.value === 'dark';
  },
  set() {
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark';
  },
});
</script>

<template>
  <ClientOnly v-if="!colorMode?.forced">
    <UButton
      :icon="isDark ? 'i-fluent-weather-sunny-24-regular' : 'i-fluent-weather-moon-24-regular'"
      :class="props.class"
      @click="isDark = !isDark"
    />
    <template #fallback>
      <slot name="fallback">
        <div class="size-8" />
      </slot>
    </template>
  </ClientOnly>
</template>
