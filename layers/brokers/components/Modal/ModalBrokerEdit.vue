<script setup lang="ts">
import * as z from 'zod';
import type { StateBrokerUpdate } from '../../types/broker';

interface Props {
  brokerId: string | undefined;
}
const props = defineProps<Props>();
const { t } = useI18n();

const schema = z.object({
  name: z.string().min(1),
  username: z
    .string()
    .min(1)
    .regex(/^[a-zA-Z0-9._]+$/, {
      message: t('message.errors.form.invalid_username'),
    }),
  role: z.string().min(1),
  email: z.string().email(),
  primaryEmail: z.string().email(),
  phone: z.string().min(1, { message: t('message.errors.form.required') }),
  avatarFile: z
    .instanceof(File, { message: t('message.errors.form.required') })
    .refine(file => file.size > 0, {
      message: t('message.errors.form.required'),
    })
    .nullable(),
});

const open = defineModel<boolean>('open');

const brokerStore = useBrokerStore();

const state = ref<StateBrokerUpdate>({ ...InitialStateBrokerUpdate });

watchEffect(async () => {
  if (open.value && props.brokerId) {
    await brokerStore.getBrokerById(props.brokerId);
    if (brokerStore.broker) {
      state.value = {
        avatar: brokerStore.broker?.avatar,
        avatarFile: null,
        email: brokerStore.broker?.currentWorkspaceEmail,
        name: brokerStore.broker?.name,
        phone: brokerStore.broker?.phone,
        primaryEmail: brokerStore.broker.primaryEmail,
        role: undefined,
        username: brokerStore.broker.username,
      };
    }
  }
});

// const toast = useToast();
const onSubmit = async () => {
  // const response = await brokerStore.createBroker(state.value);
  // if (response) {
  //   open.value = false;
  //   toast.add({ title: 'Acción exitosa', description: 'Asesor agregado con éxito' });
  //   state.value = { ...InitialStateBrokerCreate };
  // }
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
        id-form="form-update"
        type-form="edit"
        :schema="schema"
        @submit="onSubmit"
      />
    </template>
    <template #footer>
      <UButton
        :label="$t('message.buttons.cancel')"
        size="lg"
        variant="ghost"
        block
      />
      <UButton
        :label="$t('message.buttons.update')"
        size="lg"
        block
      />
    </template>
  </UModal>
</template>
