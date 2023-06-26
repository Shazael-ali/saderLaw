<script setup lang="ts">
import Button from "@/modules/bootstrap/Button.vue";
import Spinner from "@/modules/bootstrap/Spinner.vue";
import { onMounted, ref } from "vue";

const btn = ref<any>(null);

// setInterval(() => {
//   if (btn.value?.spinning?.()) {
//     btn.value?.stop?.();
//   } else {
//     btn.value?.start?.();
//   }
// }, 5000);

onMounted(() => {
  btn.value?.start?.();
})
</script>
<template>
  <div>Login X...</div>
  <Button ref="btn" color="warning" spinner-small> Login </Button>
  <Button outline color="warning"> Login </Button>
  <Spinner color="success" type="grow" small></Spinner>
</template>
<style scoped lang="scss">
div {
  color: blue;
}
</style>
