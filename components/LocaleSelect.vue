<script setup lang="ts">
const { locale, locales, setLocale } = useI18n();

const items = computed(() => locales.value.map(({ name, code }) => ({ label: name, value: code })));

const selectedLocale = computed({
  get: () => items.value.find(item => item.value === locale.value),
  set: value => value && setLocale(value.value),
});
</script>

<template>
  <USelectMenu
    v-model="selectedLocale"
    :items="items"
    :search-input="false"
    icon="i-fluent-local-language-24-regular"
    variant="none"
  />
</template>
