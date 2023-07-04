<script setup lang="ts" generic="T">
import Icon from "@/components/Icon.vue";
import { Fields, FetchCallback, Field } from "@/modules/crud/lib/crud";
import { mdiSortAscending, mdiSortDescending } from "@mdi/js";
import { shallowRef } from "vue";

type Props = {
  fields: Fields;
  fetch: FetchCallback<T>;
  keyName?: string;
};

const { fields, fetch, keyName = "id" } = defineProps<Props>();

type GlobalSlots = {
  before: any;
  after: any;
};

type HeaderSlots = {
  [Property in keyof T as `${Property}Header`]: {
    field: Field;
  };
};

type ValueSlots = {
  [Property in keyof T]: {
    field: Field;
    item: T;
  };
};

type Slots = GlobalSlots & HeaderSlots & ValueSlots;
defineSlots<Slots>();

const data = shallowRef<T[]>([]);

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
            <th class="fitable">#</th>
            <template
              v-for="(field, index) in fields"
              :key="`${field.name}-${index}`"
            >
              <th :class="{ fitable: field.fitable }">
                <div class="d-flex gap-2" @click.prevent.stop="">
                  <span>
                    <slot :name="`${field.name}Header`" :field="field">
                      {{ field.label }}
                    </slot>
                  </span>
                  <template v-if="field.sortable">
                    <Icon :name="mdiSortAscending" class="ms-auto" />
                  </template>
                </div>
              </th>
            </template>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, r) in data" :key="item[keyName]">
            <tr>
              <td class="fitable">{{ r + 1 }}</td>
              <template
                v-for="(field, c) in fields"
                :key="`${field.name}-${c}`"
              >
                <td :class="{ fitable: field.fitable }">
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
<style scoped lang="scss">
.fitable {
  text-align: center;
  white-space: nowrap;
  width: 1%;
}
</style>
