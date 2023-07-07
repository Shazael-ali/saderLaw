<script setup lang="ts">
import Button from "@/modules/bootstrap/components/Button.vue";
import Crud from "@/modules/crud/components/Crud.vue";
import { Fields } from "@/modules/crud/lib/crud";
import { createModel } from "@/modules/form/hooks/model";
import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";
import { shallowRef } from "vue";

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

const Member = class extends Model {
  get id(): Field {
    return this.field("id", "ID", this.initData?.id ?? null);
  }

  get name(): Field {
    return this.field("name", "Name", this.initData?.name ?? "");
  }

  get since(): Field {
    return this.field("since", "Since", this.initData?.since ?? "");
  }

  get rules(): any[] {
    return [[[this.name], RequiredRule]];
  }
};

const [model, newModel, destroyModel] = createModel(Member);

newModel();

const save = async () => {
  const valid = await model.value?.validate();
  if (valid) {
    // todo...
  }
};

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
  <form v-if="model" class="p-5 pt-0" @submit.prevent="save">
    <div class="mb-3">
      <input
        type="text"
        :value="model.name.value"
        @input="(e: any) => model?.name.update(e.target.value)"
        :placeholder="model.name.label"
        @focus="model.name.touch"
        @blur="model.name.blur"
        class="form-control"
      />
      <template v-if="model.name.hasErrors">
        <div class="text-danger">{{ model.name.errors.join(", ") }}</div>
      </template>
    </div>
    <input
      type="text"
      :value="model.since.value"
      @input="(e: any) => model?.since.update(e.target.value)"
      :placeholder="model.since.label"
    />
    <pre>
      {{ model.name.label }} : {{ model.name.value }}
      {{ model.since.label }} : {{ model.since.value }}
    </pre>
    <Button type="submit">Save</Button>
  </form>
</template>
<style scoped lang="scss"></style>
