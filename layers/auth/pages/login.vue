<script setup lang="ts">
import { z } from 'zod';

definePageMeta({
  layout: 'guest',
  auth: {
    unauthenticatedOnly: true,
    navigateAuthenticatedTo: '/',
  },
});
const { t } = useI18n();
const schema = z.object({
  username: z.string().email(t('message.errors.form.invalid_email')),
  password: z.string().min(8, t('message.errors.form.min_password')),
});

const state = ref({
  username: '',
  password: '',
});

const { login } = useAuth();
const toast = useToast();

const onSubmitLogin = async () => {
  try {
    await login(state.value);
  }
  catch {
    toast.add({ title: t('message.errors.login.general'), color: 'error' });
  }
};
</script>

<template>
  <section class="h-full flex items-center justify-center">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5 w-full h-full p-2">
      <div class="bg-radial-[at_25%_25%] from-[#7839cd] to-[#24113E] to-75% h-full rounded-2xl hidden md:block" />
      <UCard
        class="rounded-3xl divide-y-0 ring-0 content-center w-full max-w-xl mx-auto"
        :ui="{ header: 'pt-10 pb-4' }"
      >
        <template #header>
          <h1 class="text-2xl text-center font-semibold">
            {{ t('message.login.title') }}
          </h1>
          <p class="text-center max-w-9/12 mx-auto">
            {{ t('message.login.description') }}
          </p>
        </template>
        <UForm
          class="flex flex-col gap-y-3"
          :schema="schema"
          :state="state"
          @submit="onSubmitLogin"
        >
          <UFormField
            v-validate-input
            name="username"
            :label="t('message.labels.email')"
            :ui="{ label: 'group-focus-within:text-primary group-[.invalid]:text-red-500' }"
          >
            <UInput
              v-model="state.username"
              placeholder="Ingresa tu correo electrónico"
              :ui="{ base: 'px-4 py-3.5' }"
              class="w-full"
              type="email"
            />
          </UFormField>
          <AuInputCustomPassword
            v-model="state.password"
            :label="t('message.labels.password')"
            :ui="{ base: 'px-4 py-3.5' }"
          />
          <UButton
            class="mt-12 py-3.5"
            type="submit"
            block
          >
            <span class="font-medium">
              {{ t('message.buttons.login') }}
            </span>
          </UButton>
        </UForm>
      </UCard>
    </div>
  </section>
</template>
