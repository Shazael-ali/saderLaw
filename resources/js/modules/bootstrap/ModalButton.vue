<script setup lang="ts">
import Button from "@/modules/bootstrap/Button.vue";
import { ref, onMounted, nextTick } from "vue";

defineOptions({
  inheritAttrs: false,
});

type Slots = {
  default: any;
  modal(props: { element: (el: any) => void }): any;
};
const slots = defineSlots<Slots>();

const modalRef = ref<any>(null);
const opened = ref<boolean>(false);

const open = () => {
  opened.value = true;
  nextTick(() => {
    modalRef.value?.open();
    nextTick(() => {
      console.log(modalRef.value);
    });
  });
};

const modalRefHandler = (el: any) => {
  modalRef.value = el;
};

onMounted(() => {});
</script>
<template>
  <Button @click="open" v-bind="$attrs">
    <slot></slot>
  </Button>
  <template v-if="opened">
    <slot name="modal" :element="modalRefHandler"></slot>
  </template>
</template>
