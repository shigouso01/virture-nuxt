<script setup lang="ts">
// import iconRuta from '../assets/icons/iconohome2.svg';

definePageMeta({
  auth: false,
});
</script>

<template>
  <section class="flex flex-col items-center justify-center h-screen gap-3.5 text-center">
    <img
      src="/icons/iconohome2.svg"
      alt="Ícono de recorrido"
      class="w-36 h-36 xl:w-56 y-56"
    >
    <h2 class="text-2xl font-bold xl:text-4xl">
      ¿Sin recorridos aún?
    </h2>

    <p class="mb-1 text-base xl:text-xl">
      Crea uno, agrega propiedades y planea tu ruta
    </p>

    <UButton
      label="Iniciar recorrido"
      size="lg"
      class="mt-8 rounded-[6px] px-4 py-3"
    />
  </section>
</template>
