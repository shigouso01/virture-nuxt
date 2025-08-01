<script setup lang="ts" generic="T">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { ZodObject, ZodRawShape } from 'zod';
import type { Role } from '~/types/global';

interface RefState {
  avatar?: string;
  avatarFile: File | null;
  confirmPassword?: string;
  email: string;
  name: string;
  password?: string;
  phone: string;
  primaryEmail: string;
  role: Role | undefined;
  username?: string;
}

interface Props {
  typeForm: 'edit' | 'create';
  idForm: string;
  schema: ZodObject<ZodRawShape>;
}

interface Emits {
  (e: 'submit', payload: FormSubmitEvent<RefState>): void;
}

defineProps<Props>();
const emit = defineEmits<Emits>();

const developments = [
  {
    name: 'Desarrollo 1',
    project: 'Proyecto 1',
  },
  {
    name: 'Hana Ni',
    project: 'Hana',
  },
  {
    name: 'Noranta',
    project: 'Dos 70',
  },
  {
    name: 'Altea Residencial',
    project: 'Altea',
  },
  {
    name: 'Monteverde',
    project: 'Verde Vivo',
  },
  {
    name: 'Lomas del Sol',
    project: 'Sol Habitat',
  },
  {
    name: 'Amanecer',
    project: 'Nuevo Día',
  },
  {
    name: 'Altura 27',
    project: 'Vista Alta',
  },
  {
    name: 'Torres del Lago',
    project: 'Lago Azul',
  },
  {
    name: 'Valle Encantado',
    project: 'Encanto Real',
  },
  {
    name: 'Residencial Prisma',
    project: 'Prisma',
  },
  {
    name: 'Puerta del Mar',
    project: 'Costamar',
  },
  {
    name: 'Jardines de Zafiro',
    project: 'Zafiro',
  },
  {
    name: 'Nova Habitat',
    project: 'Nova',
  },
  {
    name: 'Villa Serena',
    project: 'Serena',
  },
  {
    name: 'Luna Norte',
    project: 'Lunaria',
  },
  {
    name: 'Horizonte Vivo',
    project: 'Horizonte',
  },
];

const availableDevelopments = computed(() => {
  return developments
    .filter(development => !developmentsSelected.value
      .some(_d => _d.name === development.name),
    );
});

const developmentsSelected = ref<typeof developments>([]);

const state = defineModel<RefState>({ required: true });

const previewAvatar = ref('');

watch(() => state.value.avatarFile, (newValue) => {
  if (newValue) previewAvatar.value = URL.createObjectURL(newValue);
  else {
    URL.revokeObjectURL(previewAvatar.value);
    previewAvatar.value = '';
  }
});
</script>

<template>
  <UForm
    :id="idForm"
    :schema="schema"
    :state="state"
    class="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6 mb-3"
    @submit="(payload) => emit('submit', payload)"
  >
    <div class="sm:col-span-2 flex flex-col sm:flex-row gap-4  items-center">
      <UAvatar
        class="size-32 object-cover"
        :src="previewAvatar || state.avatar"
      />
      <UFormField
        name="avatarFile"
      >
        <AuInputCustomFile
          v-model:file="state.avatarFile"
          name="avatarFile"
          variant="soft"
          size="lg"
        />
      </UFormField>
    </div>
    <UFormField
      v-validate-input
      :label="$t('message.labels.name')"
      name="name"
    >
      <UInput
        v-model="state.name"
        size="xl"
        icon="i-fluent-person-24-filled"
        class="w-full"
      />
    </UFormField>
    <UFormField
      v-validate-input
      :label="$t('message.labels.username')"
      name="username"
    >
      <UInput
        v-model="state.username"
        name="username"
        size="xl"
        icon="i-fluent-person-24-filled"
        class="w-full"
      />
    </UFormField>
    <UFormField
      v-validate-input
      :label="$t('message.labels.role')"
      name="role"
    >
      <USelect
        v-model="state.role"
        size="xl"
        :items="roles"
        icon="i-fluent-apps-shield-16-regular"
        :ui="{ item: 'capitalize', value: 'capitalize' }"
        class="w-full"
      />
    </UFormField>
    <UFormField
      v-validate-input
      class="opacity-75"
      :label="$t('message.labels.primary_email')"
      name="primaryEmail"
    >
      <UInput
        v-model="state.primaryEmail"
        disabled
        variant="soft"
        size="xl"
        icon="i-fluent-mail-24-filled"
        class="w-full"
      />
    </UFormField>
    <UFormField
      v-validate-input
      :label="$t('message.labels.email')"
      name="email"
    >
      <UInput
        v-model="state.email"
        size="xl"
        icon="i-fluent-mail-24-filled"
        class="w-full"
      />
    </UFormField>
    <UFormField
      v-validate-input
      :label="$t('message.labels.phone')"
      name="phone"
    >
      <UInput
        v-model="state.phone"
        size="xl"
        name="phone"
        icon="i-fluent-call-24-filled"
        class="w-full"
        autocomplete="off"
      />
    </UFormField>
    <AuInputCustomPassword
      v-if="typeForm == 'create'"
      v-model="state.password"
      :label="$t('message.labels.password')"
      name="password"
      icon="i-fluent-call-24-filled"
      size="xl"
      class="w-full"
    />
    <AuInputCustomPassword
      v-if="typeForm == 'create'"
      v-model="state.confirmPassword"
      :label="$t('message.labels.confirmPassword')"
      name="confirmPassword"
      icon="i-fluent-call-24-filled"
      size="xl"
      class="w-full"
    />
    <template v-if="false">
      <p class="text-sm font-medium sm:col-span-2 text-orange-400">
        Por seguridad, recuerda avisar al nuevo asesor actualizar su contraseña.
      </p>
      <div class=" sm:col-span-2 flex flex-col gap-y-2">
        <div class="flex items-end gap-x-2 justify-between mb-2">
          <h3 class="text-lg font-medium">
            Proyectos asignados
          </h3>
          <UInput
            placeholder="Search"
            icon="i-fluent-search-24-regular"
            variant="soft"
            size="lg"
            class="w-full lg:max-w-xs ml-auto"
            :ui="{ base: 'text-sm px-4 py-3' }"
          />
        </div>
        <div class="grid grid-cols-2 gap-2 md:gap-3 lg:gap-4 xl:gap-5">
          <UCard :ui="{ body: 'flex gap-x-2 gap-y-3 flex-wrap' }">
            <template #header>
              <p class="text-sm font-semibold">
                Desarrollos seleccionados
              </p>
              <span class="text-(--ui-text-muted) truncate text-xs font-medium text-wrap">Selecciona el chip para activar o desactivar la asigación automatica
              </span>
            </template>
            <UBadge
              v-for="development in developmentsSelected"
              :key="development.name"
              variant="soft"
              size="lg"
            >
              <div>
                {{ development.name }} <span class="text-xs font-normal">(Asiganción activada)</span>
              </div>
              <template #trailing>
                <UIcon
                  name="i-fluent-dismiss-24-regular"
                  class="shrink-0"
                  @click="developmentsSelected = developmentsSelected.filter(_d => _d.name != development.name)"
                />
              </template>
            </UBadge>
          </UCard>
          <UCard
            :ui="{ body: 'flex gap-x-2 gap-y-3 flex-wrap' }"
            class="w-full"
          >
            <template #header>
              <div class="flex justify-between gap-x-2">
                <p class="text-sm font-semibold">
                  Desarrollos disponibles
                </p>
                <UButton
                  variant="link"
                  class="p-0 text-xs"
                  label="Agregar todos"
                />
              </div>
            </template>
            <UBadge
              v-for="development in availableDevelopments"
              :key="development.name"
              size="lg"
              variant="soft"
              @click="developmentsSelected.push(development)"
            >
              {{ development.name }}
            </UBadge>
          </UCard>
        </div>
      </div>
    </template>
  </UForm>
</template>
