<script setup lang="ts">
import type { InputProps } from '@nuxt/ui';

interface Props extends /* @vue-ignore */ InputProps {
  name?: string;
}

const props = defineProps<Props>();

const file = defineModel<File | null>('file');

function changeFile(event: Event) {
  const eventFile = event.target as HTMLInputElement;
  if (!eventFile.files) {
    file.value = null;
    return;
  }
  if (eventFile.files.length === 0) {
    file.value = null;
    return;
  }
  file.value = eventFile.files[0];
}
const formBus = inject(formBusInjectionKey, null);
function revokeFile() {
  file.value = null;
  valueInput.value = '';
  formBus?.emit({
    type: 'input',
    name: props.name ?? 'file',
    eager: true,
  });
}

const valueInput = ref<string>();
</script>

<template>
  <div class="flex items-center gap-x-4">
    <UInput
      v-model="valueInput"
      accept="image/jpeg, image/png, image/jpg"
      v-bind="{ ...props, type: 'file' }"
      @change="changeFile"
    >
      <template
        v-if="file"
        #trailing
      >
        <UButton
          color="neutral"
          variant="link"
          size="sm"
          icon="i-lucide-circle-x"
          aria-label="Clear input"
          class="backdrop-blur-2xl"
          @click="revokeFile"
        />
      </template>
    </UInput>
  </div>
</template>
