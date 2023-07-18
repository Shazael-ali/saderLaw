<script setup lang="ts">
import Form from "@/modules/form2/components/Form.vue";
import { defineRules, defineInit } from "@/modules/form2/lib/model";
import { Required } from "@/modules/form2/rules/required";
import StringInput from "@/modules/form2/components/StringInput.vue";
import Icon from "@/components/Icon.vue";
import { mdiAccount, mdiCalendar } from "@mdi/js";

type Item = {
  id?: number;
  name?: string;
  since?: string;
};

const fields = {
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

const rules = defineRules(fields, (model) => {
  Required(model.name);
});

const data = { name: "Oussama Sobh" };

const onFormInit = defineInit(fields, (form) => {
  form.model.name.events.afterUpdate.listen(({ sender }) => {
    console.log(sender?.label, " : ", sender?.value);
  });
});
</script>
<template>
  <Form :fields="fields" :rules="rules" :data="data" @init="onFormInit">
    <template #="{ model, data, errors }">
      <div class="mb-3">
        <StringInput :field="model.name">
          <template #before>
            <Icon :path="mdiAccount" />
          </template>
        </StringInput>
      </div>
      <div class="mb-3">
        <StringInput :field="model.since" type="number">
          <template #before>
            <Icon :path="mdiCalendar" />
          </template>
        </StringInput>
      </div>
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
</template>
