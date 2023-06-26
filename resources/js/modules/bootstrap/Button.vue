<script setup lang="ts">
import { computed, ref } from "vue";
import type { ButtonColor } from "./types";

type Props = {
  color?: ButtonColor;
  outline?: boolean;
  size?: null | "sm" | "lg";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

const {
  color = "primary",
  outline = false,
  size = null,
  type = "button",
  disabled = false,
} = defineProps<Props>();

const classes = computed(() => {
  const cls: any = { btn: true };
  if (outline) {
    cls[`btn-outline-${color}`] = true;
  } else {
    cls[`btn-${color}`] = true;
  }
  if (size) {
    cls[`btn-${size}`] = true;
  }
  return cls;
});

const isDisabled = ref<boolean>(disabled);

const enable = () => {
  isDisabled.value = false;
};

const disable = () => {
  isDisabled.value = true;
};

defineExpose({ enable, disable });
</script>
<template>
  <button :type="type" :class="classes" :disabled="isDisabled" v-bind="$attrs">
    <slot></slot>
  </button>
</template>
<style lang="scss">
@use "@scss/bootstrap/base" as *;
@import "@node_modules/bootstrap/scss/buttons";
</style>
