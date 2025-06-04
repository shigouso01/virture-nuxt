<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui';
import { LeadCommentType } from '../../types/lead-detail';

const open = defineModel<boolean>('open', { default: false, required: false });
const route = useRoute();
const router = useRouter();
watch(
  route,
  () => {
    const leadId = route.query.leadId as string;
    if (leadId) open.value = true;
    else open.value = false;
  },
  { immediate: true },
);

watch(open, (newValue) => {
  if (!newValue && route.query.leadId) router.push({ name: 'leads', query: {} });
});

const items: TabsItem[] = [
  {
    label: 'Comentarios',
    slot: 'comments',
    icon: 'i-fluent-chat-24-regular',
  },
  {
    label: 'Perfil App',
    icon: 'i-fluent-document-target-24-regular',
  },
  {
    label: 'Stats',
    icon: 'i-fluent-chart-multiple-24-regular',
  },
];

const autoSave = ref(false);

const lead = ref({
  comments: [
    {
      _id: '683e8c2044b6b7a0ab68efb0',
      text: 'Este es mi comentario',
      created_at: new Date('2025-06-03T05:46:08.778Z'),
      broker_id: '615cba6650f31649931a0453',
      type: LeadCommentType.Comment,
      comment_id: '683e8c2044b6b7a0ab68efb0',
      image_src: null,
      audio_src: null,
    },
    {
      _id: '683e8c2e05e7dcc25fe3180d',
      text: 'Mi nuevo comentario con archivo',
      created_at: new Date('2025-06-03T05:46:22.792Z'),
      broker_id: '615cba6650f31649931a0453',
      type: LeadCommentType.Comment,
      comment_id: '683e8c2e05e7dcc25fe3180d',
      image_src: 'https://res.cloudinary.com/capital28-investments/image/upload/v1748929582/Capital%2028/Comments%20Image%20Capital%2028/fuimonos_bartolo_b8yhqy.jpg',
      audio_src: null,
    },
    {
      _id: '6825054031813d0f70ded5bb',
      text: 'inmo prueba zapier creó la oportunidad y asignó a Alexander García',
      created_at: new Date('2025-05-14T21:04:00.093Z'),
      broker_id: '5db311dd0a23f12a4f0696b3',
      type: LeadCommentType.MessageSystem,
    },
    {
      _id: '6825054031813d0f70ded5bc',
      text: 'La oportunidad se detectó como duplicado por: Email, Teléfono',
      created_at: new Date('2025-05-14T21:04:00.093Z'),
      broker_id: '6825054031813d0f70ded5bd',
      type: LeadCommentType.MessageSystem,
    },
    {
      _id: '68250554cf25b2baad6123d3',
      text: 'Alexander García abrió el prospecto, 20 segundos después haber sido asignado.',
      created_at: new Date('2025-05-14T21:04:20.176Z'),
      broker_id: '5db311dd0a23f12a4f0696b3',
      type: LeadCommentType.MessageSystem,
    },
    {
      _id: '6825055531813d0f70ded5c7',
      text: '\'Alexander García\' cambió la fase de \'Asignado\' a \'Por Perfilar\'',
      created_at: new Date('2025-05-14T21:04:21.656Z'),
      broker_id: '5db311dd0a23f12a4f0696b3',
      type: LeadCommentType.MessageSystem,
    },
    {
      _id: '6826334216b594cd96d001c1',
      text: 'Asignación masiva: \'Alexander García\' reasignó de \'Alexander García\' a \'Alexis Alexis\'',
      created_at: new Date('2025-05-15T18:32:34.113Z'),
      broker_id: '5db311dd0a23f12a4f0696b3',
      type: LeadCommentType.MessageSystem,
    },
    {
      _id: '682633661dedc45a67212625',
      text: 'Asignación masiva: \'Alexander García\' reasignó de \'Alexis Alexis\' a \'asaely\'',
      created_at: new Date('2025-05-15T18:33:10.302Z'),
      broker_id: '5db311dd0a23f12a4f0696b3',
      type: LeadCommentType.MessageSystem,
    },
    {
      _id: '6838c33c46f5105cdc75b8f6',
      text: 'Alexander García reasignó de \'asaely\' a \'Alexis Alexis\'',
      created_at: new Date('2025-05-29T20:27:40.763Z'),
      broker_id: '5db311dd0a23f12a4f0696b3',
      type: LeadCommentType.MessageSystem,
    },
    {
      _id: '6838c33c46f5105cdc75b8f7',
      text: '\'Alexander García\' cambió la fase de \'Por Perfilar\' a \'Asignado\'',
      created_at: new Date('2025-05-29T20:27:40.763Z'),
      broker_id: '5db311dd0a23f12a4f0696b3',
      type: LeadCommentType.MessageSystem,
    },
  ],
});
</script>

<template>
  <UModal
    v-model:open="open"
    title="Detalle de Lead"
    :ui="{ content: 'w-full max-h-dvh h-full sm:h-auto lg:max-w-5xl', title: 'flex items-center justify-between w-full', wrapper: 'w-full mr-12' }"
  >
    <template #title>
      <p>Detalle del lead</p>
      <USwitch
        v-model="autoSave"
        label="Guardado automatico"
      />
    </template>
    <template #body>
      <div class="grid grid-cols-2 gap-x-4 gap-y-6 mb-3">
        <UFormField label="Nombre">
          <UInput
            size="xl"
            icon="i-fluent-person-24-filled"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Email">
          <UInput
            size="xl"
            icon="i-fluent-mail-24-filled"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Teléfono">
          <UInput
            size="xl"
            icon="i-fluent-call-24-filled"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Ubicación">
          <UInput
            size="xl"
            icon="i-fluent-location-24-filled"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Interesado en">
          <UInput
            size="xl"
            icon="i-fluent-heart-24-filled"
            class="w-full"
          />
        </UFormField>
        <div class="grid grid-cols-2 gap-4">
          <UFormField label="¿Dondé se enteró?">
            <UInput
              size="xl"
              class="w-full"
            />
          </UFormField>
          <UFormField label="¿Cómo nos contactó?">
            <UInput
              size="xl"
              class="w-full"
            />
          </UFormField>
        </div>
        <div class="col-span-2 grid grid-cols-10 gap-4">
          <UFormField
            label="Presupuesto"
            class="col-span-7"
          >
            <UInput
              size="xl"
              icon="i-fluent-money-24-filled"
              class="w-full"
            />
          </UFormField>
          <UFormField
            label="Moneda"
            class="col-span-3"
          >
            <UInput
              size="xl"
              icon="i-fluent-currency-dollar-euro-24-filled"
              class="w-full"
            />
          </UFormField>
        </div>
        <UFormField label="Asesor">
          <UInput
            size="xl"
            icon="i-fluent-person-accounts-24-filled"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Fase del Lead">
          <UInput
            size="xl"
            icon="i-fluent-plant-cattail-24-filled"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Idioma">
          <UInput
            size="xl"
            icon="i-fluent-local-language-24-filled"
            class="w-full"
          />
        </UFormField>
        <div class="col-span-2 group-focus-within:">
          <UFormField label="Observaciones">
            <UTextarea
              size="xl"
              class="w-full"
            />
          </UFormField>
        </div>
      </div>
      <div>
        <UTabs
          :items="items"
          variant="link"
          class="gap-4 w-full"
          :ui="{
            trigger: 'flex-1',
            indicator: 'h-[3px] rounded-b-none rounded-t-full',
          }"
        >
          <template #comments>
            <CommentTab :comments="lead.comments" />
          </template>
          <template #content="{ item }">
            <p>This is the {{ item.label }} tab.</p>
          </template>
        </UTabs>
      </div>
    </template>
    <template
      v-if="!autoSave"
      #footer
    >
      <UButton
        label="Cancelar"
        variant="outline"
        class="ml-auto max-w-32"
        block
        @click="open = false"
      />
      <UButton
        label="Guardar"
        class="max-w-32"
        block
      />
    </template>
  </UModal>
</template>
