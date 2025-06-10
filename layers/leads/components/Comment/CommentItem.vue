<script setup lang="ts">
import type { LeadComment } from '../../types/lead-detail';

interface Props {
  comment: LeadComment;
  isFirstElement?: boolean;
  isLastElement?: boolean;
}

defineProps<Props>();
</script>

<template>
  <div class="hover:bg-(--ui-bg-muted) flex gap-x-6 peer px-5 rounded">
    <div class="flex flex-col items-center justify-center shrink-0">
      <span
        v-if="isFirstElement"
        class="rounded-full size-1 aspect-square bg-primary"
      />
      <span class="w-px h-full bg-(--ui-bg-accented)" />
      <span class="rounded-full size-2 aspect-square bg-primary" />
      <span class="w-px h-full bg-(--ui-bg-accented)" />
      <span
        v-if="isLastElement"
        class="rounded-full size-1 aspect-square bg-primary"
      />
    </div>
    <div class="flex flex-col pr-4 py-3">
      <div class="flex mb-2">
        <p class="text-xs text-(--ui-text-muted)">
          <span class="font-semibold text-(--ui-text)">Virture Bot</span>
          @{{ dateDayjs(comment.created_at).format('DD MMM. hh:mm a') }}
        </p>
      </div>
      <p class="text-xs text-(--ui-text-muted)">
        {{ comment.text }}
      </p>
    </div>
  </div>
</template>
