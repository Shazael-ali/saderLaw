<script setup lang="ts" generic="T">
import Icon from "@/components/Icon.vue";
import { Fields, FetchCallback, Field } from "@/modules/crud/lib/crud";
import { useThemeStore } from "@/modules/theme";
import { mdiSort, mdiSortAscending, mdiSortDescending } from "@mdi/js";
import { shallowRef, ref } from "vue";
import { storeToRefs } from "pinia";

type Props = {
  fields: Fields;
  fetch: FetchCallback<T>;
  keyName?: string;
};

const { fields, fetch, keyName = "id" } = defineProps<Props>();

type GlobalSlots = {
  before: any;
  after: any;
  topActions: any;
  actions: (props: { item: T }) => any;
};

type HeaderSlots = {
  [Property in keyof T as `${string & Property}Header`]: (props: {
    field: Field;
  }) => any;
};

type ValueSlots = {
  [Property in keyof T]: (props: { field: Field; item: T }) => any;
};

type Slots = GlobalSlots & HeaderSlots & ValueSlots;
defineSlots<Slots>();

const themeStore = useThemeStore();
const { isDarkTheme } = storeToRefs<any>(themeStore);

const data = shallowRef<T[]>([]);
const page = ref<number>(1);
const perPage = ref<number>(20);
const filter = ref<any>({});
const sortName = ref<string>(keyName);
const sortAsc = ref<boolean>(true);

const load = async () => {
  data.value = await fetch({
    page: page.value,
    perPage: perPage.value,
    filter: filter.value,
    sort: `${sortAsc.value ? "" : "-"}${sortName.value}`.trim(),
  });
};

const loadSort = async (field: Field) => {
  if (field.sortable) {
    sortName.value = field.name;
    sortAsc.value = !sortAsc.value;
    load();
  }
};

load();
</script>
<template>
  <div class="crud-component">
    <slot name="before"></slot>
    <div class="row">
      <div class="col-md-5">Search...</div>
      <div class="col-md-7">
        <div class="d-flex gap-2 justify-content-end align-items-center">
          <slot name="topActions"></slot>
        </div>
      </div>
    </div>
    <div class="table-responsive">
      <table
        class="table table-striped-columns table-hover table-bordered"
        :class="{ 'table-dark': isDarkTheme }"
      >
        <thead>
          <tr>
            <th class="fitable no-select">#</th>
            <template
              v-for="(field, index) in fields"
              :key="`${field.name}-${index}`"
            >
              <th
                :class="{
                  fitable: field.fitable,
                  'no-select': true,
                  pointer: field.sortable,
                  'table-active': field.sortable && sortName === field.name,
                }"
              >
                <div class="d-flex gap-2" @click.prevent.stop="loadSort(field)">
                  <span>
                    <slot :name="`${field.name}Header`" :field="field">
                      {{ field.label }}
                    </slot>
                  </span>
                  <template v-if="field.sortable && sortName === field.name">
                    <Icon
                      :path="sortAsc ? mdiSortAscending : mdiSortDescending"
                      class="ms-auto text-primary"
                    />
                  </template>
                  <template v-else>
                    <Icon :path="mdiSort" class="ms-auto text-muted" />
                  </template>
                </div>
              </th>
            </template>
            <template v-if="$slots.actions">
              <th class="fitable no-select">Actions</th>
            </template>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, r) in data" :key="item[keyName]">
            <tr>
              <td class="fitable no-select">{{ r + 1 }}</td>
              <template
                v-for="(field, c) in fields"
                :key="`${field.name}-${c}`"
              >
                <td
                  :class="{
                    fitable: field.fitable,
                    'select-all': true,
                    'table-active': field.sortable && sortName === field.name,
                    border: field.sortable && sortName === field.name,
                  }"
                >
                  <slot :name="`${field.name}`" :field="field" :item="item">
                    {{ item[field.name] }}
                  </slot>
                </td>
              </template>
              <template v-if="$slots.actions">
                <td class="fitable no-select">
                  <div class="d-flex gap-2 align-items-start">
                    <slot name="actions" :item="item"></slot>
                  </div>
                </td>
              </template>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
    <div>Pagination...</div>
    <slot name="after"></slot>
  </div>
</template>
<style scoped lang="scss">
.fitable {
  text-align: center;
  white-space: nowrap;
  width: 1%;
}
.no-select {
  user-select: none;
}
.select-all {
  user-select: all;
}
.pointer {
  cursor: pointer;
}
</style>
