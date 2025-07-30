<script setup lang="ts">
definePageMeta({
  auth: false,
});

const navigateToNew = async () => {
  await navigateTo('/new-tour');
};
</script>

<template>
  <section class="flex flex-col gap-6 p-6">
    <div>
      <p class="text-2xl font-semibold xl:text-3xl">
        Seleccionar propiedades
      </p>
    </div>

    <PropertiesTable />

    <div class="flex justify-between items-center">
      <UButton
        label="Regresar"
        color="neutral"
        variant="outline"
        class="flex justify-center w-40 h-8 mb-2 mt-4 rounded-[6px] px-4 xl:w-44 xl:h-10"
        @click="navigateToNew"
      />

      <UButton
        label="Agregar"
        size="lg"
        class="flex justify-center w-40 h-8 mb-2 mt-4 rounded-[6px] px-4 xl:w-44 xl:h-10"
      />
    </div>
  </section>
</template>
