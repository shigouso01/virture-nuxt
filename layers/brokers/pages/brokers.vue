<script setup lang="ts">
definePageMeta({ name: 'brokers' });
useHead({ title: 'Brokers' });

const { locale } = useI18n();

const showModalBrokerCreate = ref(false);
const showModalBrokerEdit = ref(false);
const showModalBrokerDetail = ref(false);
const showModalBrokerDelete = ref(false);

const brokerId = ref<string>();

const onEditBroker = (id: string) => {
  brokerId.value = id;
  showModalBrokerEdit.value = true;
};

const onDetailBroker = (id: string) => {
  brokerId.value = id;
  showModalBrokerDetail.value = true;
};

const onDeleteBroker = (id: string) => {
  brokerId.value = id;
  showModalBrokerDelete.value = true;
};

const onCreateBroker = () => showModalBrokerCreate.value = true;
</script>

<template>
  <section class="pb-4 h-full flex flex-col">
    <TableBrokersFilters @click:create-broker="onCreateBroker" />
    <TableBrokers
      :key="locale"
      @click:edit-broker="onEditBroker"
      @click:detail-broker="onDetailBroker"
      @click:delete-broker="onDeleteBroker"
    />
    <ModalBrokerCreate v-model:open="showModalBrokerCreate" />
    <ModalBrokerEdit
      v-model:open="showModalBrokerEdit"
      :broker-id="brokerId"
    />
    <ModalBrokerDetail
      v-model:open="showModalBrokerDetail"
      :broker-id="brokerId"
    />
    <ModalBrokerDelete
      v-model:open="showModalBrokerDelete"
      :broker-id="brokerId"
    />
  </section>
</template>
