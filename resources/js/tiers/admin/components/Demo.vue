<script setup lang="ts">
import Form from "@/modules/form2/components/Form.vue";
import { defineReady } from "@/modules/form2/lib/model";
import { require } from "@/modules/form2/rules/require";
import StringInput from "@/modules/form2/components/StringInput.vue";
import Icon from "@/components/Icon.vue";
import { mdiAccount, mdiCalendar } from "@mdi/js";
import { hasOne } from "@/modules/form2/lib/relation";

type Item = {
  id?: number;
  first_name?: string;
  last_name?: string;
  since?: string;
};

type Image = {
  url?: string;
  size?: string;
};

const fields = {
  id: {
    name: "id",
    label: "ID",
    value: (data?: Item) => data?.id ?? null,
  },
  firstName: {
    name: "first_name",
    label: "First Name",
    value: (data?: Item) => data?.first_name ?? "Jawdat",
  },
  lastName: {
    name: "last_name",
    label: "Last Name",
    value: (data?: Item) => data?.last_name ?? "Sobh",
  },
  since: {
    name: "since",
    label: "Since",
    value: (data?: Item) => data?.since ?? "1987",
  },
};

const image = {
  url: {
    name: "url",
    label: "Url",
    value: (data) => data?.url ?? "",
  },
  size: {
    name: "size",
    label: "Size",
    value: (data) => data?.size ?? "",
  },
};

const ready = defineReady(fields, (form) => {
  require(form.model.firstName, form.model.lastName).enable(true);

  hasOne<Image, string, Item, keyof typeof fields>(form, "avatar", image);

  console.log(form.relation);

  form.model.firstName.events.afterUpdate.listen(({ sender }) => {
    console.log(sender?.label, " : ", sender?.value);
  });
});

const data = { first_name: "Oussama", last_name: "Sobh", since: "2023" };
</script>
<template>
  <Form :fields="fields" :data="data" @ready="ready">
    <template #="{ model, data, errors }">
      <div class="row mb-3">
        <div class="col-md-6">
          <StringInput :field="model.firstName">
            <template #before>
              <Icon :path="mdiAccount" />
            </template>
          </StringInput>
        </div>
        <div class="col-md-6">
          <StringInput :field="model.lastName">
            <template #before>
              <Icon :path="mdiAccount" />
            </template>
          </StringInput>
        </div>
      </div>
      <div class="row mb-3">
        <div class="col-md-6">
          <StringInput :field="model.since" type="number">
            <template #before>
              <Icon :path="mdiCalendar" />
            </template>
          </StringInput>
        </div>
      </div>
    </template>
  </Form>
</template>
