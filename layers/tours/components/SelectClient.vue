<script setup lang="ts">
interface UserItem {
  label: string;
  value: string;
  email: string;
  avatar: { src: string };
}

const users: UserItem[] = [
  {
    label: 'Leanne Graham',
    value: '1',
    email: 'Sincere@april.biz',
    avatar: { src: 'https://i.pravatar.cc/120?img=1' },
  },
  {
    label: 'Ervin Howell',
    value: '2',
    email: 'Shanna@melissa.tv',
    avatar: { src: 'https://i.pravatar.cc/120?img=2' },
  },
  {
    label: 'Clementine Bauch',
    value: '3',
    email: 'Nathan@yesenia.net',
    avatar: { src: 'https://i.pravatar.cc/120?img=3' },
  },
  {
    label: 'Patricia Lebsack',
    value: '4',
    email: 'Julianne.OConner@kory.org',
    avatar: { src: 'https://i.pravatar.cc/120?img=4' },
  },
  {
    label: 'Chelsey Dietrich',
    value: '5',
    email: 'Lucio_Hettinger@annie.ca',
    avatar: { src: 'https://i.pravatar.cc/120?img=5' },
  },
  {
    label: 'Mrs. Dennis Schulist',
    value: '6',
    email: 'Karley_Dach@jasper.info',
    avatar: { src: 'https://i.pravatar.cc/120?img=6' },
  },
  {
    label: 'Kurtis Weissnat',
    value: '7',
    email: 'Telly.Hoeger@billy.biz',
    avatar: { src: 'https://i.pravatar.cc/120?img=7' },
  },
  {
    label: 'Nicholas Runolfsdottir V',
    value: '8',
    email: 'Sherwood@rosamond.me',
    avatar: { src: 'https://i.pravatar.cc/120?img=8' },
  },
  {
    label: 'Glenna Reichert',
    value: '9',
    email: 'Chaim_McDermott@dana.io',
    avatar: { src: 'https://i.pravatar.cc/120?img=9' },
  },
  {
    label: 'Clementina DuBuque',
    value: '10',
    email: 'Rey.Padberg@karina.biz',
    avatar: { src: 'https://i.pravatar.cc/120?img=10' },
  },
];
</script>

<template>
  <UInputMenu
    :items="users"
    icon="i-lucide-user"
    class="w-64"
    placeholder="Seleccione el prospecto"
    :ui="{ content: 'min-w-fit' }"
  >
    <template #item-label="{ item }">
      {{ item.label }}

      <span class="text-muted">
        {{ item.email }}
      </span>
    </template>
  </UInputMenu>
</template>
