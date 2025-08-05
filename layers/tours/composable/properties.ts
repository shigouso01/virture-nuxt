import type Properties from '../types/properties';

type PropertiesResponse = Properties[];

export const Useproperties = defineStore('properties', () => {
  const { $virtureAuthFetch } = useNuxtApp();
});
