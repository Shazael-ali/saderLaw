<script setup lang="ts">
import Button from "@/modules/bootstrap/Button.vue";
import ButtonGroup from "@/modules/bootstrap/ButtonGroup.vue";
import ButtonToolbar from "@/modules/bootstrap/ButtonToolbar.vue";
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
});
</script>
<template>
  <div><Spinner color="success" type="grow" small></Spinner> Login X...</div>
  <ButtonToolbar>
    <ButtonGroup class="me-3">
      <Button ref="btn" color="warning" spinner-small> Login </Button>
      <Button outline color="info"> Login </Button>
    </ButtonGroup>
    <ButtonGroup>
      <Button color="primary">Button 1</Button>
      <Button color="secondary">Button 2</Button>
      <Button color="success">Button 3</Button>
      <Button color="danger">Button 4</Button>
    </ButtonGroup>
  </ButtonToolbar>
</template>
<style scoped lang="scss">
div {
  color: blue;
}
</style>
