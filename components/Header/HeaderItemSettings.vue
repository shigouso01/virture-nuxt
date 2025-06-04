<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';
import type { PositionSidebar, SettingsSidebar } from '~/types/sidebar';

interface Props {
  settingsSidebar: SettingsSidebar;
}
const props = defineProps<Props>();
const emit = defineEmits<{
  (e: 'change:positonSidebar', positon: PositionSidebar): void;
}>();
const itemsSettings = computed<DropdownMenuItem[][]>(() => (
  [
    [
      {
        label: 'Sidebar',
        icon: 'i-lucide-palette',
        children: [{
          label: 'Posición',
          slot: 'chip',
          content: {
            align: 'center',
            collisionPadding: 16,
          },
          children: [
            { label: 'Fixed',
              type: 'checkbox',
              checked: props.settingsSidebar.position === 'fixed',
              onSelect: () => onChangePositionSidebar('fixed'),
            },
            { label: 'Sticky',
              type: 'checkbox',
              checked: props.settingsSidebar.position === 'sticky',
              onSelect: () => onChangePositionSidebar('sticky'),
            },
          ],
        }],
      },
    ],
  ]
));

const onChangePositionSidebar = (position: PositionSidebar) => {
  emit('change:positonSidebar', position);
};
</script>

<template>
  <UDropdownMenu
    :items="itemsSettings"
    :content="{ align: 'center', collisionPadding: 12 }"
  >
    <UButton
      color="neutral"
      variant="ghost"
      block
      square
      class="before:absolute before:z-[-1] before:rounded-[calc(var(--ui-radius)*1.5)] hover:text-(--ui-text-highlighted) hover:before:bg-(--ui-bg-elevated)/50 transition-colors before:transition-colors data-[state=open]:text-(--ui-text-highlighted) data-[state=open]:before:bg-(--ui-bg-elevated)/50 px-2.5 hover:bg-transparent data-[state=open]:bg-(--ui-bg-elevated)/50"
      icon="i-fluent-settings-24-regular"
      :ui="{
        leadingIcon: 'text-(--ui-text-dimmed) group-hover:text-(--ui-text)',
      }"
    />
  </UDropdownMenu>
</template>
