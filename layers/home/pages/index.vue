<script setup lang="ts">
useHead({
  title: 'Home',
});
const user = useCurrentUser();
</script>

<template>
  <section class="text-4xl font-medium p-5 text-center">
    <h1>Home</h1>
    <pre class="text-sm mt-4">
      {{ user ?? 'No hay usuario' }}
    </pre>
  </section>
</template>
