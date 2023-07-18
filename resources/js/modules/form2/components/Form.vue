<script setup lang="ts" generic="Item = {},Property extends string = string">
import Button from "@/modules/bootstrap/components/Button.vue";
import { defineForm } from "../lib/model";
import { Structure, Model, ModelRules } from "../types";
import { Ref, UnwrapNestedRefs } from "vue";

type Props = {
  fields: Structure<Item, Property>;
  rules?: ModelRules<Property>;
  data?: Item;
};
const { fields, rules = undefined, data = undefined } = defineProps<Props>();

type Slots = {
  default: (props: {
    model: UnwrapNestedRefs<Model<Property>>;
    data: Item;
    errors: undefined | { [property in Property]: string[] };
  }) => void;
};
defineSlots<Slots>();

type Emits = {
  submit: [data: Item];
};
const emit = defineEmits<Emits>();

const Form = defineForm<Item, Property>(fields, rules);

const form = Form(data);

const submit = () => {
  form.validate().then((valid: boolean) => {
    if (valid) {
      emit("submit", form.data);
    }
  });
};
</script>
<template>
  <form @submit.prevent="submit">
    <slot
      name="default"
      :model="form.model"
      :data="form.data"
      :errors="form.errors"
    ></slot>
    <Button type="submit" color="primary">Save</Button>
  </form>
</template>
