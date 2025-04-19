<script setup lang="ts">
export interface DashboardCardStat {
  phase: string;
  total: number;
  label: string;
  badge: string;
  items: {
    label: string;
    value: string;
  }[];
}
interface Props {
  stat: DashboardCardStat;
}

defineProps<Props>();
</script>

<template>
  <UCard
    :ui="{ header: 'px-7 sm:px-7 pt-7', footer: 'px-7 sm:px-7 pb-7 pt-10' }"
    variant="soft"
  >
    <template #header>
      <div class="flex justify-between items-center">
        <div>
          <h5 class="text-lg mb-1 font-medium">
            {{ stat.phase }}
          </h5>
          <div class="text-sm pb-1 text-(--ui-text-muted)">
            {{ stat.label }}
          </div>
        </div>
        <div class="text-right">
          <h4 class="text-lg mb-1 font-semibold">
            {{ stat.total }}
          </h4>
          <UBadge
            :label="stat.badge"
            variant="subtle"
          />
        </div>
      </div>
    </template>
    <template #footer>
      <div class="flex flex-col gap-3">
        <div
          v-for="(item, index) in stat.items"
          :key="index"
          class="flex items-center justify-between"
        >
          <div class="text-sm text-(--ui-text-muted)">
            {{ item.label }}
          </div>
          <div class="text-sm text-(--ui-text-muted)">
            {{ item.value }}
          </div>
        </div>
      </div>
    </template>
  </UCard>
</template>
