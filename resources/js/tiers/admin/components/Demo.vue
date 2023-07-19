<script setup lang="ts">
import Form from "@/modules/form2/components/Form.vue";
import { defineForm } from "@/modules/form2/lib/model";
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

const { defineRules, defineReady } = defineForm(fields);

const rules = defineRules(async (model) => {
  const req = await Required(model.name);
  req((rule) => {
    console.log(rule)
  })
});

const ready = defineReady((form) => {
  form.model.name.events.afterUpdate.listen(({ sender }) => {
    console.log(sender?.label, " : ", sender?.value);
  });
});

const data = { name: "Oussama Sobh" };
</script>
<template>
  <Form :fields="fields" :rules="rules" :data="data" @ready="ready">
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
    </template>
  </Form>
</template>
