<script setup lang="ts">
import Form from "@/modules/form2/components/Form.vue";
import { defineReady } from "@/modules/form2/lib/model";
import { require } from "@/modules/form2/rules/require";
import StringInput from "@/modules/form2/components/StringInput.vue";
import Icon from "@/components/Icon.vue";
import { mdiAccount, mdiCalendar } from "@mdi/js";
import { hasOne } from "@/modules/form2/lib/relation";

type Image = {
  url?: string;
  size?: string;
};

type Item = {
  id?: number;
  first_name?: string;
  last_name?: string;
  since?: string;
  avatar?: Image;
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
  avatar: image,
  identity: [image, image],
};

const ready = defineReady(fields, (form) => {
  console.log(form.model)
  require(form.firstName, form.lastName, form.avatar.url).enable(true);

  // console.log(form.firstName)

  // hasOne<Image, string, Item, keyof typeof fields>(form, "avatar", image);

  // console.log(form.relation.avatar);

  form.firstName.events.afterUpdate.listen(({ sender }) => {
    console.log(sender?.label, " : ", sender?.value);
  });
});

const data = { first_name: "Oussama", last_name: "Sobh", since: "2023" };
</script>
<template>
  <Form :fields="fields" :data="data" @ready="ready">
    <template #="{ form }">
      <pre>{{ Form.errors }}</pre>
      <div class="row mb-3">
        <div class="col-md-6">
          <StringInput :field="form.firstName">
            <template #before>
              <Icon :path="mdiAccount" />
            </template>
          </StringInput>
        </div>
        <div class="col-md-6">
          <StringInput :field="form.lastName">
            <template #before>
              <Icon :path="mdiAccount" />
            </template>
          </StringInput>
        </div>
      </div>
      <div class="row mb-3">
        <div class="col-md-4">
          <StringInput :field="form.since" type="number">
            <template #before>
              <Icon :path="mdiCalendar" />
            </template>
          </StringInput>
        </div>
        <div class="col-md-4">
          <StringInput :field="form.avatar.url">
            <template #before>
              <Icon :path="mdiCalendar" />
            </template>
          </StringInput>
        </div>
        <div class="col-md-4">
          <StringInput :field="form.avatar.size">
            <template #before>
              <Icon :path="mdiCalendar" />
            </template>
          </StringInput>
        </div>
      </div>
    </template>
  </Form>
</template>
