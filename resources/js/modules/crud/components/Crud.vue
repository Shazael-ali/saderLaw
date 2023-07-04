<script setup lang="ts" generic="T">
import { Fields, FetchCallback, Field } from "../lib/crud";
import { ref } from "vue";

type GlobalSlots = {
  before: any;
  after: any;
};

type HeaderSlots = {
  [name in keyof T]: any;
};

type ValueSlots = {
  [name in keyof T]: {
    field: Field;
    item: T;
  };
};

type Slots = GlobalSlots & HeaderSlots & ValueSlots;
defineSlots<Slots>();

type Props = {
  fields: Fields;
  fetch: FetchCallback<T>;
  keyName?: string;
};

const { fields, fetch, keyName = "id" } = defineProps<Props>();

const data = ref<any>(null);

const load = async () => {
  data.value = await fetch({ page: 1, perPage: 20, filter: {}, sort: "id" });
};

load();
</script>
<template>
  <div class="crud-component">
    <slot name="before"></slot>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>#</th>
            <template
              v-for="(field, index) in fields"
              :key="`${field.name}-${index}`"
            >
              <th>
                <span>
                  <slot :name="`${field.name}Header`" :field="field">
                    {{ field.label }}
                  </slot>
                </span>
              </th>
            </template>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, r) in data" :key="item[keyName]">
            <tr>
              <td>{{ r + 1 }}</td>
              <template
                v-for="(field, c) in fields"
                :key="`${field.name}-${c}`"
              >
                <td>
                  <slot :name="`${field.name}`" :field="field" :item="item">
                    {{ item[field.name] }}
                  </slot>
                </td>
              </template>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
    <slot name="after"></slot>
  </div>
</template>
