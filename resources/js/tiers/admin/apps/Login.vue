<script setup lang="ts">
import Crud from "@/modules/crud/components/Crud.vue";
import { Field, Fields } from "@/modules/crud/lib/crud";
import { shallowRef } from 'vue';

const fields: Fields = [
  {
    name: "id",
    label: "ID",
    fitable: true,
    sortable: true,
    searchable: true,
    visible: true,
  },
  {
    name: "name",
    label: "Name",
    fitable: false,
    sortable: true,
    searchable: true,
    visible: true,
  },
  {
    name: "since",
    label: "Since",
    fitable: true,
    sortable: true,
    searchable: true,
    visible: true,
  },
];

type Item = {
  id: number;
  name: string;
  since: string;
};

const data = shallowRef<Item[]>([
  {
    id: 1,
    name: "Codendot",
    since: "2007",
  },
  {
    id: 2,
    name: "Packndot",
    since: "2014",
  },
  {
    id: 3,
    name: "Bitminds",
    since: "2023",
  },
  {
    id: 4,
    name: "Tauri",
    since: "2019",
  },
]);

const fetch = ({}): Promise<Item[]> => {
  return new Promise((resolve) => {
    resolve(data.value);
  });
};
</script>
<template>
  <Crud :fields="fields" :fetch="fetch">
    <template #since="{ item }: { item: Item }">
      <span class="text-danger">{{ item.since }}</span>
    </template>
    <template #sinceHeader="{ field }: { field: Field }">
      <span class="text-danger">{{ field.label }}</span>
    </template>
    <template #before>
      <h2>Crud Title</h2>
    </template>
  </Crud>
</template>
<style scoped lang="scss"></style>
