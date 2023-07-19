<script setup lang="ts" generic="Item = {},Property extends string = string">
import Button from "@/modules/bootstrap/components/Button.vue";
import { createForm } from "../lib/model";
import { Structure, Model, FormRules } from "../types";
import { Form } from "../lib/form";
import { ref } from "vue";

defineOptions({
  inheritAttrs: false,
});

type Props = {
  fields: Structure<Item, Property>;
  rules?: FormRules<Item, Property>;
  data?: Item;
  buttonLabel?: string;
};
const {
  fields,
  rules = undefined,
  data = undefined,
  buttonLabel = "Save",
} = defineProps<Props>();

type Slots = {
  default: (props: {
    model: Model<Property>;
    data: Item;
    errors: undefined | { [property in Property]?: string[] };
  }) => void;
  submit: (props: { ref: (el: any) => void }) => void;
  insideSubmit: () => void;
};
defineSlots<Slots>();

type Emits = {
  ready: [form: Form<Property, Item>];
  submit: [data: Item];
};
const emit = defineEmits<Emits>();

const newForm = createForm<Item, Property>(fields, rules);

const form = newForm(data);

emit("ready", form);

const btn = ref<any>(null);
const setBtn = (el) => {
  btn.value = el;
};

const submit = () => {
  btn.value?.start?.();
  form
    .validate()
    .then((valid: boolean) => {
      if (valid) {
        emit("submit", form.data);
      }
    })
    .finally(() => {
      btn.value?.stop?.();
    });
};
</script>
<template>
  <form @submit.prevent="submit" v-binds="$attrs">
    <slot
      name="default"
      :model="form.model"
      :data="form.data"
      :errors="form.errors"
    ></slot>
    <slot name="submit" :ref="setBtn">
      <Button ref="btn" type="submit" color="primary" spinner-color="light">
        <slot name="insideSubmit">{{ buttonLabel }}</slot>
      </Button>
    </slot>
  </form>
</template>
