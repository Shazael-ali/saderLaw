<script setup lang="ts">

defineOptions({
  inheritAttrs: false,
});

type Props = {
  tag?: "ul" | "ol" | "div";
  flush?: boolean;
  horizontal?: boolean;
};
const { tag = "ul" , flush = false, horizontal = false} = defineProps<Props>();
</script>
<template>
  <component
    :is="tag"
    class="list-group"
    :class="{ 'list-group-numbered': tag === 'ol', 'list-group-flush': flush, 'list-group-horizontal': horizontal }"
    v-bind="$attrs"
  >
    <slot></slot>
  </component>
</template>
<style lang="scss">
@use "@scss/bootstrap/base" as *;
@import "@node_modules/bootstrap/scss/list-group";
</style>
