<script setup lang="ts">
definePageMeta({
  auth: false,
});

const navigateToNew = async (id: string) => {
  await navigateTo(`${id}/new-tour`);
};
</script>

<template>
  <section class="flex flex-col gap-6 p-6">
    <div>
      <p class="text-2xl font-semibold xl:text-3xl">
        Seleccionar propiedades
      </p>
    </div>

    <section class="pb-4 h-full flex flex-col">
      <PropertiesFilters />

      <div
        class="flex-1"
      >
        <PropertiesTable />
      </div>
    </section>

    <div class="flex justify-between items-center">
      <UButton
        label="Regresar"
        color="neutral"
        variant="outline"
        class="flex justify-center w-40 h-8 mb-2 mt-4 rounded-[6px] px-4 xl:w-44 xl:h-10"
        @click="navigateToNew('ij')"
      />

      <UButton
        label="Agregar"
        size="lg"
        class="flex justify-center w-40 h-8 mb-2 mt-4 rounded-[6px] px-4 xl:w-44 xl:h-10"
      />
    </div>
  </section>
</template>
