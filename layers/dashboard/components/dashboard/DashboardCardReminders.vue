<script setup lang="ts">
const reminders = [
  {
    date: new Date(),
    type: 'contact_lead',
    contact_to: 'Asael Tun Franco',
  },
  {
    date: new Date(),
    type: 'contact_lead',
    contact_to: 'Asael Tun Franco',
  },
  {
    date: new Date(),
    type: 'contact_lead',
    contact_to: 'Asael Tun Franco',
  },
];

const getClassIcon = (type: string) => {
  if (type === 'contact_lead') return 'text-info-500';
  else return 'text-primary';
};
</script>

<template>
  <UCard
    :ui="{ body: 'p-7 sm:p-7' }"
    class="h-full"
  >
    <h5 class="text-lg font-semibold">
      Proximos recordatorios
    </h5>
    <div class="mt-8 px-3 flex flex-col gap-1">
      <div
        v-for="(reminder, index) in reminders"
        :key="index"
        class="flex"
      >
        <div class="text-right pb-1">
          <h6 class="font-medium pr-2 text-sm text-nowrap">
            {{ dateDayjs(reminder.date).format('hh:mm a') }}
          </h6>
        </div>
        <div class="pb-1 flex flex-col gap-1 items-center w-7">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="size-3 shrink-0 mt-0.5"
            :class="getClassIcon(reminder.type)"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              stroke="none"
              d="M0 0h24v24H0z"
              fill="none"
            />
            <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
          </svg>
          <div
            :class="index === reminders.length - 1 ? 'hidden':'block'"
            class="h-full min-h-8 w-[1px] bg-(--ui-border)"
          />
        </div>
        <div class="pb-1 px-3">
          <h6 class="text-sm font-medium">
            Contactar al lead <b>{{ reminder.contact_to }}</b>
          </h6>
        </div>
      </div>
    </div>
  </UCard>
</template>
