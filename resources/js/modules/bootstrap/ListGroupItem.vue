<script setup lang="ts">
import { ListGroupColor } from "./types";

defineOptions({
  inheritAttrs: false,
});

type Props = {
  active?: boolean;
  disabled?: boolean;
  clickable?: boolean;
  color?: ListGroupColor;
};
const {
  active = false,
  disabled = false,
  clickable = false,
  color = "light",
} = defineProps<Props>();
</script>
<template>
  <component
    :is="clickable ? 'a' : 'li'"
    :href="clickable ? '#' : null"
    class="list-group-item"
    :class="{
      'list-group-item-action': clickable,
      [`list-group-item-${color}`]: true,
      active,
      disabled,
    }"
    :aria-current="active ? 'true' : undefined"
    :aria-disabled="disabled ? 'true' : undefined"
    v-bind="$attrs"
  >
    <slot></slot>
  </component>
</template>
