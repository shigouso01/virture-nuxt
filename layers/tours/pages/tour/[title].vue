<script setup lang="ts">
const route = useRoute();
</script>

<template>
  <div class="flex flex-col gap-3">
    <div>
      <h2 class="text-xl md:text-3xl font-semibold mb-1">
        Historial → propiedades del recorrido {{ route.params.title }}
      </h2>
      <h3 class="text-lg font-normal mb-1">
        Consulta aqui todas las propiedades del recorrido, junto con su hora, fecha y retroalimentación correspondiente
      </h3>
    </div>
    <div>
      <h3 class="text-lg font-normal mb-2">
        Prospecto
      </h3>
      <div class="flex flex-row gap-3">
        <NuxtImg
          v-slot="{ src, isLoaded, imgAttrs }"
          src="https://placehold.co/40x40"
          alt="usuario"
          width="40"
          height="40"
          :custom="true"
        >
          <img
            v-if="isLoaded"
            v-bind="imgAttrs"
            :src="src"
            class="rounded-full"
            alt="usuario"
          >
        </NuxtImg>

        <div>
          <h4 class="text-sm font-semibold">
            Usuario
          </h4>
          <h4 class="text-sm font-normal">
            correo
          </h4>
        </div>
      </div>
    </div>
    <section>
      <UTable
        ref="table"
        v-model:column-pinning="columnPinning"
        :data="leads"
        :columns="columns"
        sticky
        class="flex-1 ring ring-(--ui-border) rounded-t-xl rounded-b flex max-h-full"
        :ui="{ th: 'text-nowrap text-xs', td: 'text-(--ui-text) [&:has([role=checkbox])]:pe-4 z-10', base: 'h-full' }"
        @select="onSelect"
      >
        <template #action-cell="{ row }">
          <div class="flex w-full justify-center">
            <UButton
              icon="i-fluent-eye-24-filled"
              variant="soft"
              square
              class="rounded-full"
              :to="{ path: '/leads', query: { leadId: row.original._id } }"
              @click="openModalLead = true"
            />
          </div>
        </template>
        <template #name-cell="{ row }">
          <div class="">
            <p>{{ row.original.name }}</p>
            <p class="text-xs">
              {{ dateDayjs(row.original.created_at).format('D MMM YYYY h:mm A') }}
            </p>
          </div>
        </template>
        <template #source-cell="{ row }">
          <div class="flex gap-2">
            <img
              :src="row.original.source.icon"
              class="shrink-0 size-6 rounded-full"
            >
            <p>{{ row.original.source.name }}</p>
          </div>
        </template>
        <template #assigned-cell="{ row }">
          <SelectBrokerLead :default-value="row.original.assigned" />
        </template>
        <template #postponed_date_at-cell="{ row }">
          <SelectReminderToContactLead :default-value="row.original.postponed.date_at" />
        </template>
        <template #reviewed_date_at-cell="{ row }">
          <UButton
            v-if="row.original.reviewed.date_at && row.original.created_at && itsImmediate(row.original.created_at, row.original.reviewed.date_at)"
            icon="i-fluent-flash-24-regular"
            class="rounded-full p-2"
            color="warning"
          />
          <span v-else />
        </template>
        <template #external_broker-cell="{ row }">
          <IconExternalBroker v-if="row.original.external_broker" />
        </template>
      </UTable>
      <div class="px-4 py-3.5 text-sm text-muted">
        {{ table?.tableApi?.getFilteredSelectedRowModel().rows.length || 0 }} of
        {{ table?.tableApi?.getFilteredRowModel().rows.length || 0 }} row(s) selected.
      </div>
      <LeadModalDetail v-model:open="openModalLead" />
    </section>
  </div>
</template>
