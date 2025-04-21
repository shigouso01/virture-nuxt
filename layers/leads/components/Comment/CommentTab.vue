<script setup lang="ts">
import type { LeadComment } from '../../types/lead-detail';

interface Props {
  comments: LeadComment[];
}

defineProps<Props>();
</script>

<template>
  <section class="mt-6">
    <div class="w-full flex gap-x-4">
      <UInput
        size="lg"
        class="grow"
      />
      <UButton
        icon="i-fluent-send-24-regular"
        square
        size="lg"
        class="h-min"
      />
    </div>
    <div class="flex flex-col mt-6">
      <CommentItem
        v-for="(comment, index) in comments"
        :key="comment._id"
        :comment="comment"
        :is-first-element="index === 0"
        :is-last-element="index === comments.length - 1"
      />
    </div>
  </section>
</template>
