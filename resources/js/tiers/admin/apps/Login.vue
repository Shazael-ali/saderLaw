<script setup lang="ts">
import Crud from "@/modules/crud/components/Crud.vue";
import { Fields } from "@/modules/crud/lib/crud";
import { defineForm, defineModel } from "@/modules/form/hooks/define-form";
import { shallowRef } from "vue";
// import { createForm } from "@/modules/form/lib/form";
// import { defineForm, newModel, defineModel } from '../../../modules/form/hooks/define-form';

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

const form = defineForm({
  firstName: {
    name: "first_name",
    label: "First Name",
    value: <Item>(data: Item) => "Jawdat",
  },
  lastName: {
    name: "last_name",
    label: "Last Name",
    value: (data) => "Sobh",
  },
});

const [model, newModel, destroyModel] = form.toModel();

// const [model, newModel, destroyModel] = defineModel(form);

// newModel();

// console.log(model.value);

// const [model, form] = defineForm({
//   firstName: {
//     name: "first_name",
//     label: "First Name",
//     value: <Item>(data: Item) => "Jawdat",
//   },
//   lastName: {
//     name: "last_name",
//     label: "Last Name",
//     value: (data) => "Sobh",
//   },
// });

// const form = createForm({
//   firstName: {
//     name: "first_name",
//     label: "First Name",
//     value: "Jawdat",
//   },
//   lastName: {
//     name: "last_name",
//     label: "Last Name",
//     value: "Sobh",
//   },
// });

// console.log(form.firstName.label, " : ", form.firstName.value);
// console.log(form.lastName.label, " : ", form.lastName.value);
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
  <!-- <div class="p-5 pt-0">
    <input type="text" v-model="model.firstName.value" :placeholder="model.firstName.label" >
    <input type="text" v-model="model.lastName.value" :placeholder="model.lastName.label" >
    <div>
      {{ model.firstName.value }} {{ model.lastName.value }}
    </div>
  </div> -->
</template>
<style scoped lang="scss"></style>
