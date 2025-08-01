<script setup lang="ts">
import * as z from 'zod';
import type { StateBrokerCreate } from '../../types/broker';

const open = defineModel<boolean>('open');
const { t } = useI18n();

const schema = z.object({
  name: z.string().min(1, { message: t('message.errors.form.required') }),
  username: z
    .string()
    .min(1)
    .regex(/^[a-zA-Z0-9._]+$/, {
      message: t('message.errors.form.invalid_username'),
    }),
  role: z.string({ message: t('message.errors.form.required') }).min(1, { message: t('message.errors.form.required') }),
  email: z.string().email({ message: t('message.errors.form.invalid_email') }),
  primaryEmail: z.string().email({ message: t('message.errors.form.invalid_email') }),
  phone: z.string().min(1, { message: t('message.errors.form.required') }),
  password: z.string().min(1, { message: t('message.errors.form.required') }),
  confirmPassword: z.string().min(1, { message: t('message.errors.form.required') }),
  avatarFile: z
    .instanceof(File, { message: t('message.errors.form.required') })
    .refine(file => file.size > 0, {
      message: t('message.errors.form.required'),
    }),
});

const state = ref<StateBrokerCreate>({ ...InitialStateBrokerCreate });

const brokerStore = useBrokerStore();
const toast = useToast();
const onSubmit = async () => {
  const response = await brokerStore.createBroker(state.value);
  if (response) {
    open.value = false;
    toast.add({ title: 'Acción exitosa', description: 'Asesor agregado con éxito' });
    state.value = { ...InitialStateBrokerCreate };
  }
};
</script>

<template>
  <UModal
    v-model:open="open"
    title="Agregar asesor"
    description="Agregar asesor inmobiliario"
    :ui="{
      description: 'sr-only',
      content: 'w-full max-h-dvh h-full sm:h-auto lg:max-w-5xl',
    }"
  >
    <template #body>
      <FormBroker
        v-model="state"
        id-form="form-create"
        type-form="create"
        :schema="schema"
        @submit="onSubmit"
      />
    </template>
    <template #footer>
      <UButton
        :label="$t('message.buttons.cancel')"
        size="lg"
        variant="ghost"
        :disabled="brokerStore.status === 'loading'"
        block
      />
      <UButton
        :label="$t('message.buttons.add')"
        form="form-create"
        :loading="brokerStore.status === 'loading'"
        type="submit"
        size="lg"
        block
      />
    </template>
  </UModal>
</template>
