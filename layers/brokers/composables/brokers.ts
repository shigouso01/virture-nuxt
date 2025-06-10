export const useBrokersStore = defineStore('brokersStore', () => {
  return {
    brokers: computed(() => contactsCapitalTobrokers()),
  };
});
