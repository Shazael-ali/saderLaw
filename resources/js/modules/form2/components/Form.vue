<script setup lang="ts" generic="Item = {},Property extends string = string">
import Button from "@/modules/bootstrap/components/Button.vue";
import { defineForm } from "../lib/model";
import { Structure, Model, ModelRules } from "../types";
import { UnwrapNestedRefs, UnwrapRef, computed, ref } from "vue";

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
    errors: UnwrapRef<undefined | { [property in Property]: string[] }>;
  }) => void;
};
defineSlots<Slots>();

type Emits = {
  submit: [data: Item];
};
const emit = defineEmits<Emits>();

const Form = defineForm<Item, Property>(fields, rules);

const form = Form(data);

const errors = ref<undefined | { [property in Property]: string[] }>(form.errors);

const submit = () => {
  form.validate().then((valid: boolean) => {
    errors.value = form.errors as any;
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
      :errors="errors"
    ></slot>
    <Button type="submit" color="primary">Save</Button>
  </form>
</template>
