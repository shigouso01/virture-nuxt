<script setup lang="ts">
import type { InputProps } from '@nuxt/ui';

interface Props {
  label?: string;
  name?: string;
  placeholder?: string;
  ui?: InputProps['ui'];
  size?: InputProps['size'];
}

const showPassword = ref(false);
const password = defineModel({ type: String });

defineProps<Props>();
</script>

<template>
  <UFormField
    v-validate-input
    :label="label"
    :name="name ? name : 'password'"
  >
    <UInput
      v-model="password"
      class="w-full"
      :placeholder="placeholder ?? 'Ingresa tu contraseña'"
      :type="showPassword ? 'text' : 'password'"
      :size="size"
      :ui="ui"
    >
      <template #trailing>
        <UButton
          color="neutral"
          variant="link"
          size="sm"
          :icon="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
          :aria-label="showPassword ? 'Hide password' : 'Show password'"
          :aria-pressed="showPassword"
          aria-controls="password"
          class="cursor-pointer"
          @click="showPassword = !showPassword"
        />
      </template>
    </UInput>
  </UFormField>
</template>
