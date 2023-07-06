<script setup lang="ts">
import Crud from "@/modules/crud/components/Crud.vue";
import { Fields } from "@/modules/crud/lib/crud";
import { shallowRef } from "vue";
import { defineManager } from "@/modules/form/hooks/defines";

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

const definition = {
  id: {
    name: "id",
    label: "ID",
    value: (data: Item) => data?.id ?? null,
  },
  name: {
    name: "name",
    label: "Name",
    value: (data) => data?.name ?? "Jawdat Sobh",
  },
  since: {
    name: "since",
    label: "Since",
    value: (data) => data?.since ?? "1987",
  },
};

const {newModel} = defineManager(definition);
const model = newModel();

const fetch = ({ sort }: any): Promise<Item[]> => {
  return new Promise((resolve) => {
    const desc = sort.startsWith("-");
    const name = sort.replace("-", "");
    data.value.sort((a: any, b: any) => {
      if (desc) {
        return b[name] < a[name] ? -1 : b[name] > a[name] ? 1 : 0;
      }
      return b[name] > a[name] ? -1 : b[name] < a[name] ? 1 : 0;
    });
    resolve(data.value);
  });
};

// (() => {

// })();
// const model = newModel();

// console.log(' >>> ',model);
</script>
<template>
  <div class="p-5">
    <Crud :fields="fields" :fetch="fetch">
      <template #since="{ item }">
        <span class="text-danger">{{ item.since }}</span>
      </template>
      <template #sinceHeader="{ field }">
        <span class="text-danger">{{ field.label }}</span>
      </template>
      <template #before>
        <h2>Crud Title</h2>
      </template>
      <template #actions="{ item }"> actions... </template>
      <template #topActions> top actions... </template>
    </Crud>
  </div>
  <div class="p-5 pt-0">
    <input type="text" v-model="model.name.value" :placeholder="model.name.label" >
    <input type="text" v-model="model.since.value" :placeholder="model.since.label" >
    <div>
      {{ model.name.value }} {{ model.since.value }}
    </div>
  </div>
</template>
<style scoped lang="scss"></style>
