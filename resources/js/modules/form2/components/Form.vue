<script setup lang="ts" generic="Item = {},Property extends string = string">
import { defineForm } from "../lib/model";
import { Structure, Model, ModelRules } from "../types";
import { UnwrapNestedRefs } from 'vue';

type Props = {
  fields: Structure<Item, Property>;
  rules?: ModelRules<Property>;
  data?: Item;
};
const { fields, rules = undefined, data = undefined } = defineProps<Props>();

console.log(rules)

type Slots = {
  default: (props: { model: UnwrapNestedRefs<Model<Property>>; data: Item }) => void;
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
    <slot name="default" :model="form.model" :data="form.data"></slot>
  </form>
</template>
