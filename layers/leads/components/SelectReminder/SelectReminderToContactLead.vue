<script setup lang="ts">
import type { Dayjs } from 'dayjs';
import type { BadgeProps } from '@nuxt/ui';
import { UButton } from '#components';

interface ItemReminder {
  label: string;
  date: Dayjs | undefined;
}
interface Props {
  defaultValue: Date;
}

const props = defineProps<Props>();
const openModalChangeReminder = ref(false);
const value = ref<Dayjs>(dateDayjs(props.defaultValue));
const preValue = ref<Dayjs | undefined>(dateDayjs(props.defaultValue));
const now = dateDayjs();
const itemsReminder = ref<ItemReminder[]>([
  {
    label: '2 Hrs',
    date: now.add(2, 'hour'),
  },
  {
    label: '1 Día',
    date: now.add(1, 'day'),
  },
  {
    label: '3 Días',
    date: now.add(3, 'day'),
  },
  {
    label: '1 Semana',
    date: now.add(1, 'week'),
  },
  {
    label: '1 Mes',
    date: now.add(1, 'month'),
  },
  {
    label: '3 Meses',
    date: now.add(3, 'month'),
  },
  {
    label: 'Personalizado',
    date: undefined,
  },
]);
const getVariant = computed<BadgeProps['variant']>(() =>
  value.value.isBefore(now) ? 'soft' : 'solid',
);
const getColor = computed<BadgeProps['color']>(() => {
  if (value.value.isBefore()) return 'error';

  const diffInHours = value.value.diff(now, 'hour');

  if (diffInHours > 24) return 'info';
  else return 'success';
});

const onSaveReminder = () => {
  if (!preValue.value) return;
  value.value = preValue.value;
  openModalChangeReminder.value = false;
};
const showInputReminderCustom = ref(false);
const selectItemReminder = (item: ItemReminder) => {
  preValue.value = item.date;
  if (item.label === 'Personalizado') {
    showInputReminderCustom.value = true;
  }
  else {
    showInputReminderCustom.value = false;
  }
};
</script>

<template>
  <section>
    <UPopover
      v-model:open="openModalChangeReminder"
      :close-delay="0"
      mode="click"
      :ui="{ content: 'max-w-[calc(100vw-14px)]' }"
    >
      <UButton
        :color="getColor"
        :variant="getVariant"
        :icon="value.isBefore() ? 'i-fluent-warning-24-regular':'i-fluent-clock-24-regular'"
        size="sm"
        block
      >
        <p class="first-letter:uppercase">
          {{ value.fromNow() }}
        </p>
      </UButton>

      <template #content>
        <UCard :ui="{ footer: 'flex gap-x-2' }">
          <template #header>
            Agendado al 21-abr-2025
          </template>
          <template #default>
            <UFormField
              label="Agendar"
            >
              <section class="flex flex-wrap gap-2">
                <UButton
                  v-for="item in itemsReminder"
                  :key="item.label"
                  :label="item.label"
                  :variant="item.date?.isSame(preValue) ? 'solid':'outline'"
                  @click="selectItemReminder(item)"
                />
              </section>
            </UFormField>
            <SelectReminderCustomDate
              v-if="showInputReminderCustom"
              v-model:date="preValue"
            />
          </template>
          <template #footer>
            <UButton
              label="Cancelar"
              variant="outline"
            />
            <UButton
              label="Agendar"
              @click="onSaveReminder"
            />
          </template>
        </UCard>
      </template>
    </UPopover>
  </section>
</template>
