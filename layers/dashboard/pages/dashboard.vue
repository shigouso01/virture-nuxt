<script setup lang="ts">
</script>

<template>
  <section class="flex flex-col gap-6">
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <UCard>
        <p class="text-lg font-semibold mb-1">
          Bienvenido Asael
        </p>
        <p class="text-(--ui-text-muted) text-sm mb-1">
          Revisa todas tus estadisticas
        </p>
        <UButton
          label="Ver ahora"
          size="lg"
          class="mb-2 mt-4 rounded-full"
        />
      </UCard>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div
          v-for="i in 3"
          :key="i"
          class=""
        >
          <DashboardCardStatTop />
        </div>
      </div>
    </div>
    <div class="grid grid-cols-1 xl:grid-cols-6 gap-6">
      <div class="xl:col-span-4">
        <DashboardChartLeads />
      </div>
      <div class="xl:col-span-2 flex flex-col gap-6">
        <DashboardCardTopUser
          name="Asael Tun Franco"
          label="Asesor"
          category="#1 más Leads"
          image="https://spike-nuxtjs-pro-main.netlify.app/images/profile/user3.jpg"
        />
        <DashboardCardTopUser
          name="Asael Tun Franco"
          label="Admin"
          category="#1 más ventas"
          image="https://spike-nuxtjs-pro-main.netlify.app/images/profile/user3.jpg"
        />
        <DashboardCardReminders />
      </div>
    </div>
    <DashboardStatsCard />
  </section>
</template>
