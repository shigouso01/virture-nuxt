<script setup lang="ts">
import type { SelectProps } from '@nuxt/ui';

interface Props {
  ui?: SelectProps['ui'];
  size?: SelectProps['size'];
}

defineProps<Props>();

const { locale, locales, setLocale } = useI18n();
const { t } = useI18n();
const items = computed(() => locales.value.map(({ name, code }) => ({ label: t(`message.labels.${name?.toLocaleLowerCase()}`), value: code })));

const selectedLocale = computed({
  get: () => items.value.find(item => item.value === locale.value),
  set: (value) => {
    setLocale(value!.value);
    window.location.reload();
  },
});
</script>

<template>
  <USelectMenu
    v-model="selectedLocale"
    :items="items"
    :ui="ui"
    :size="size"
    :search-input="false"
    icon="i-fluent-local-language-24-regular"
    variant="none"
    class="group-focus-within:ring-0 group-[.opened]:ring-0"
  />
</template>
