<script setup lang="ts">
definePageMeta({
  auth: false,
});

const items = ref([
  {
    label: 'Recorrido 1',
  },
  {
    label: 'Recorrido 2',
  },
  {
    label: 'Recorrido 3',
  },
  {
    label: 'Recorrido 4',
  },
]);
</script>

<template>
  <section class="flex flex-col gap-6 p-6">
    <div class="flex justify-between items-center">
      <p class="text-2xl font-semibold xl:text-3xl">
        Panel recorridos
      </p>
      <ExportButton />
    </div>

    <!-- CARDS: -->
    <div class="flex flex-col xl:flex-row items-center gap-6 mb-8">
      <!-- Card 1: -->
      <div class="w-64 h-28 xl:w-56 xl:h-36 flex flex-col p-3 gap-2 bg-primary rounded-2xl shadow">
        <div class="flex items-center gap-2">
          <UIcon
            name="i-fluent-building-home-24-regular"
            class="text-white w-5 h-5"
          />
          <p class="text-sm text-white">
            Propiedades mejor calificadas
          </p>
        </div>
        <div class="flex items-center justify-center p-4 w-full">
          <p class="text-xl text-white font-semibold">
            30
          </p>
        </div>
      </div>

      <!-- Card 2: -->
      <div class="w-64 h-28 xl:w-56 xl:h-36 flex flex-col p-3 gap-2 bg-primary rounded-2xl shadow">
        <div class="flex items-center gap-2">
          <UIcon
            name="i-lucide-user-round"
            class="text-white w-5 h-5"
          />
          <p class="text-sm text-white">
            Asesor más activo
          </p>
        </div>
        <div class="flex items-center justify-center p-4 w-full">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full overflow-hidden">
              <img
                src="https://spike-nuxtjs-pro-main.netlify.app/images/profile/user3.jpg"
                alt="foto de perfil"
                class="w-full h-full object-cover"
              >
            </div>

            <div>
              <p class="text-white text-xl font-semibold">
                cliente name
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Card 3: -->
      <div class="w-64 h-28 xl:w-56 xl:h-36 flex flex-col p-3 gap-2 bg-primary rounded-2xl shadow">
        <div class="flex items-center gap-2">
          <UIcon
            name="i-fluent-star-28-regular"
            class="text-white w-5 h-5"
          />
          <p class="text-sm text-white">
            Calificaciones promedio
          </p>
        </div>
        <div class="flex items-center justify-center p-4 w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="45"
            height="45"
            viewBox="0 0 69 69"
            fill="none"
          >
            <path
              d="M34.5 50.5089C34.5 50.5089 23.2958 50.5089 18.0291 43.7425C17.69 43.3068 17.6811 42.7071 17.9652 42.2336C18.4712 41.3903 19.6573 41.3021 20.3458 42.0043C23.4896 45.2105 25.9245 45.6302 29 46.5089C32.5 47.5089 37.5 47.5089 40 46.5089C42.2229 45.6198 44.9557 44.981 48.5957 41.8157C49.3316 41.1759 50.4843 41.3161 50.986 42.1523C51.2974 42.6713 51.2721 43.332 50.8805 43.7936C45.1832 50.5089 34.5 50.5089 34.5 50.5089Z"
              fill="white"
              stroke="white"
            />
            <path
              d="M26.0462 32.7759C24.6389 29.9744 21.2958 29.2214 19.4037 33.057C19.1292 33.6135 18.5863 34.0074 17.9658 34.0052C17.1554 34.0023 16.5 33.3446 16.5 32.5342L16.5 32.5C16.5 31.1753 16.6134 29.7838 17.4261 28.7377C18.1512 27.8045 19.0769 27.2544 19.9648 26.9325C21.8948 26.2327 24.0916 26.2474 26.048 26.8695C26.974 27.1639 27.9292 27.6806 28.6238 28.5792C29.4801 29.6869 29.4998 31.184 29.5 32.586L29.5 32.6269C29.5001 33.3902 28.8814 34.0089 28.1181 34.0089H27.8154C27.0424 34.0089 26.3932 33.4667 26.0462 32.7759Z"
              fill="white"
            />
            <path
              d="M29.5 32.5L29.5 32.6269M29.5 32.6269V32.6269C29.5001 33.3902 28.8814 34.0089 28.1181 34.0089H27.8154C27.0424 34.0089 26.3932 33.4667 26.0462 32.7759C24.6389 29.9744 21.2958 29.2214 19.4037 33.057C19.1292 33.6135 18.5863 34.0074 17.9658 34.0052V34.0052C17.1554 34.0023 16.5 33.3446 16.5 32.5342L16.5 32.5V32.5C16.5 31.1753 16.6134 29.7838 17.4261 28.7377C18.1512 27.8045 19.0769 27.2544 19.9648 26.9325C21.8948 26.2327 24.0916 26.2474 26.048 26.8695C26.974 27.1639 27.9292 27.6806 28.6238 28.5792C29.4884 29.6977 29.5001 31.2132 29.5 32.6269V32.6269Z"
              stroke="white"
              stroke-width="0.5"
            />
            <circle
              cx="34.5"
              cy="34.5"
              r="32"
              stroke="white"
              stroke-width="4"
            />
            <path
              d="M49.0462 32.7759C47.6389 29.9744 44.2958 29.2214 42.4037 33.057C42.1292 33.6135 41.5863 34.0074 40.9658 34.0052C40.1554 34.0023 39.5 33.3446 39.5 32.5342L39.5 32.5C39.5 31.1753 39.6134 29.7838 40.4261 28.7377C41.1512 27.8045 42.0769 27.2544 42.9648 26.9325C44.8948 26.2327 47.0916 26.2474 49.048 26.8695C49.974 27.1639 50.9292 27.6806 51.6238 28.5792C52.4801 29.6869 52.4998 31.184 52.5 32.586L52.5 32.6269C52.5001 33.3902 51.8814 34.0089 51.1181 34.0089H50.8154C50.0424 34.0089 49.3932 33.4667 49.0462 32.7759Z"
              fill="white"
            />
            <path
              d="M52.5 32.5L52.5 32.6269M52.5 32.6269V32.6269C52.5001 33.3902 51.8814 34.0089 51.1181 34.0089H50.8154C50.0424 34.0089 49.3932 33.4667 49.0462 32.7759C47.6389 29.9744 44.2958 29.2214 42.4037 33.057C42.1292 33.6135 41.5863 34.0074 40.9658 34.0052V34.0052C40.1554 34.0023 39.5 33.3446 39.5 32.5342L39.5 32.5V32.5C39.5 31.1753 39.6134 29.7838 40.4261 28.7377C41.1512 27.8045 42.0769 27.2544 42.9648 26.9325C44.8948 26.2327 47.0916 26.2474 49.048 26.8695C49.974 27.1639 50.9292 27.6806 51.6238 28.5792C52.4884 29.6977 52.5001 31.2132 52.5 32.6269V32.6269Z"
              stroke="white"
              stroke-width="0.5"
            />
          </svg>
        </div>
      </div>
    </div>

    <!-- Recorridos activos: -->
    <div class="mb-10">
      <p class="text-xl font-semibold mb-2">
        Recorridos activos
      </p>
      <ActiveToursTable />
    </div>

    <!-- propiedades visitadas: -->
    <div class="gap-6">
      <div class="flex items-center gap-x-2">
        <p class="text-xl font-semibold mb-2">
          Propiedades visitadas
        </p>
        <UInputMenu
          placeholder="Seleccione un recorrido"
          :items="items"
          size="sm"
        />
      </div>
      <VisitedPropertiesTable />
    </div>
  </section>
</template>
