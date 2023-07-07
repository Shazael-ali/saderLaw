<script lang="ts" setup>
import { Field } from "../lib/field";
import FieldWrapper from "./base/FieldWrapper.vue";

defineOptions({
  inheritAttrs: false,
});

type Props = {
  field: Field;
  noLabel?: boolean;
  placeholder?: string;
};
const props = defineProps<Props>();

const { field, noLabel = false, placeholder = props.field.label } = props;

const update = (e) => {
  field.update(e.target.value);
};

const touch = (e) => {
  field.touch(e);
};

const blur = (e) => {
  field.blur(e);
};
</script>
<template>
  <FieldWrapper :field="field" :no-label="noLabel">
    <input
      class="form-control"
      :class="{ 'is-invalid': field.hasErrors }"
      :value="field.value"
      v-bind="$attrs"
      @input="update"
      @focus="touch"
      @blur="blur"
      autocomplete="off"
      spellcheck="false"
      :placeholder="placeholder"
    />
  </FieldWrapper>
</template>
