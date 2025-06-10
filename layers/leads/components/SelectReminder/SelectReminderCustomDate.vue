<script setup lang="ts">
import { CalendarDate } from '@internationalized/date';
import type { DateValue } from '@internationalized/date';
import type { Dayjs } from 'dayjs';

const dateSelected = defineModel<Dayjs | undefined>('date', { required: true });
const modelValue = ref<CalendarDate>();
const hour = ref<number>();
const minute = ref<number>();
const minValue = new CalendarDate(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate());
const onChangeDate = (date: DateValue | null | undefined) => {
  const now = new Date();
  if (!date) return;
  const d = new Date(date?.year, date?.month - 1, date?.day, now.getHours(),
    now.getMinutes(),
    now.getSeconds(),
  );
  if (!hour.value) hour.value = now.getHours();
  if (!minute.value) minute.value = now.getMinutes();
  dateSelected.value = dateDayjs(d);
};

const onChangeHour = (newHour: number) => {
  const dayjs = dateDayjs(dateSelected.value).hour(newHour);
  if (!minute.value) minute.value = dayjs.minute();
  else dayjs.minute(minute.value);
  dateSelected.value = dayjs;
  hour.value = newHour;
};

const onChangeMinute = (newMinute: number) => {
  const dayjs = dateDayjs(dateSelected.value).minute(newMinute);
  if (!hour.value) hour.value = dayjs.hour();
  else dayjs.hour(hour.value);
  dateSelected.value = dayjs;
  minute.value = newMinute;
};
</script>

<template>
  <div
    class="mt-3 grid grid-cols-3 gap-x-2"
  >
    <UFormField
      label="Fecha"
    >
      <UPopover>
        <UButton
          color="neutral"
          variant="subtle"
          icon="i-lucide-calendar"
        >
          {{ dateSelected ? dateSelected.format('LL') : 'Selecciona una fecha' }}
        </UButton>

        <template #content>
          <UCalendar
            v-model="modelValue"
            :multiple="false"
            :range="false"
            :min-value="minValue"
            class="p-2"
            @update:model-value="(date: DateValue | null | undefined) => onChangeDate(date)"
          />
        </template>
      </UPopover>
    </UFormField>
    <UFormField
      label="Hora"
    >
      <USelect
        v-model="hour"
        :items="Array.from({ length: 24 }, (_, i) => i + 1)"
        class="w-full"
        @update:model-value="(value) => onChangeHour(value)"
      />
    </UFormField>
    <UFormField
      label="Minutos"
    >
      <USelect
        v-model="minute"
        :items="Array.from({ length: 60 }, (_, i) => i)"
        class="w-full"
        @update:model-value="(value) => onChangeMinute(value)"
      />
    </UFormField>
  </div>
</template>
