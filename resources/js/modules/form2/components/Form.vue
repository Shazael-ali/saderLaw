<script setup lang="ts" generic="T">
import { Model, defineForm } from "../lib/model";
import { Structure } from "../lib/model";

type Slots = {
  default: (props: { model: Model; data: any }) => void;
};
defineSlots<Slots>();

type Props = {
  fields: Structure<T>;
  data?: T;
};
const { fields, data = undefined } = defineProps<Props>();

type Emits = {
  submit: [data: any];
};
const emit = defineEmits<Emits>();

const Form = defineForm<T>(fields);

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
