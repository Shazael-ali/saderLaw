<script setup lang="ts">
import Button from "@/modules/bootstrap/Button.vue";
import { ref, onMounted, nextTick } from "vue";

defineOptions({
  inheritAttrs: false,
});

type Slots = {
  default: any;
  offcanvas(props: { element: (el: any) => void, closed: () => void }): any;
};
const slots = defineSlots<Slots>();

const offcanvasRef = ref<any>(null);
const opened = ref<boolean>(false);

const open = () => {
  opened.value = true;
  nextTick(() => {
    offcanvasRef.value?.open?.();
  });
};

const offcanvasRefHandler = (el: any) => {
    offcanvasRef.value = el;
};

const closed = () => {
    opened.value = false;
}

onMounted(() => {});
</script>
<template>
  <Button @click="open" v-bind="$attrs">
    <slot></slot>
  </Button>
  <template v-if="opened">
    <slot name="offcanvas" :element="offcanvasRefHandler" :closed="closed"></slot>
  </template>
</template>
