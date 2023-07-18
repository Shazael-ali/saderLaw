<script setup lang="ts">
import Icon from "@/components/Icon.vue";
import Button from "@/modules/bootstrap/components/Button.vue";
import Dropdown from "@/modules/bootstrap/components/Dropdown.vue";
import DropdownItem from "@/modules/bootstrap/components/DropdownItem.vue";
import Crud from "@/modules/crud/components/Crud.vue";
import { Fields } from "@/modules/crud/lib/crud";
import StringInput from "@/modules/form/components/StringInput.vue";
import { createModel } from "@/modules/form/hooks/model";
import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";
import Form from "@/modules/form2/components/Form.vue";
import { Required } from "@/modules/form2/rules/required";
import { mdiAccount, mdiCalendar, mdiFloppy } from "@mdi/js";
import { shallowRef } from "vue";
import { defineRules, defineInit } from "@/modules/form2/lib/model";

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
  id?: number;
  name?: string;
  since?: string;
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

// form 2 .....................................................................

// const [fields2, rules2] = defineForm<Item>({
//   fields: {
//     id: {
//       name: "id",
//       label: "ID",
//       value: (data?: Item) => data?.id ?? null,
//     },
//     name: {
//       name: "name",
//       label: "Name",
//       value: (data?: Item) => data?.name ?? "Jawdat Sobh",
//     },
//     since: {
//       name: "since",
//       label: "Since",
//       value: (data?: Item) => data?.since ?? "1987",
//     },
//   },
//   rules(model) {
//     Required(model.name);
//   },
// });

const fields2 = {
  id: {
    name: "id",
    label: "ID",
    value: (data?: Item) => data?.id ?? null,
  },
  name: {
    name: "name",
    label: "Name",
    value: (data?: Item) => data?.name ?? "Jawdat Sobh",
  },
  since: {
    name: "since",
    label: "Since",
    value: (data?: Item) => data?.since ?? "1987",
  },
};

const rules2 = defineRules(fields2, (model) => {
  Required(model.name);
})

const data2: Item = { name: "Oussama Sobh" };

const onFormInit = defineInit(fields2, (form) => {
  form.model.name.events.afterUpdate.listen(({sender}) => {
    console.log(sender?.label, ' : ', sender?.value)
  })
})

</script>
<template>
  <div class="p-5">
    <Form :fields="fields2" :rules="rules2" :data="data2" @init="onFormInit">
      <template #="{ model, data, errors }">
        <input
          :value="model.name.value"
          @input="(e: any) => model.name.update(e?.target?.value ?? '')"
          @focus="() => model.name.touch()"
          @blur="(e) => model.name.blur(e)"
        />
        <template v-if="model.name.errors">
          {{ model?.name?.errors?.join?.(",") }}
        </template>
        <input
          type="number"
          :value="model.since.value"
          @input="(e: any) => model.since.update(e?.target?.value ?? '')"
          @focus="() => model.since.touch()"
          @blur="(e) => model.since.blur(e)"
        />
        <pre>{{ data }}</pre>
        <pre>{{ errors?.name?.join?.(",") }}</pre>
      </template>
    </Form>
  </div>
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
      <StringInput :field="model.name">
        <template #before>
          <Icon :path="mdiAccount" />
        </template>
      </StringInput>
    </div>
    <div class="mb-3">
      <StringInput :field="model.since" placeholder="Type Birth Year">
        <template #buttonBefore>
          <Dropdown title="Select Defined">
            <DropdownItem @click.prevent>1987</DropdownItem>
            <DropdownItem @click.prevent>1990</DropdownItem>
            <DropdownItem @click.prevent>2000</DropdownItem>
            <DropdownItem @click.prevent>2010</DropdownItem>
            <DropdownItem @click.prevent>2020</DropdownItem>
            <DropdownItem @click.prevent>2023</DropdownItem>
          </Dropdown>
        </template>
        <template #after>
          <Icon :path="mdiCalendar" />
        </template>
      </StringInput>
    </div>
    <pre>
      {{ model.name.label }} : {{ model.name.value }}
      {{ model.since.label }} : {{ model.since.value }}
    </pre>
    <Button type="submit"> <Icon :path="mdiFloppy" />Save </Button>
  </form>
</template>
<style scoped lang="scss"></style>
