<script setup lang="ts">
import Alert from "@/modules/bootstrap/Alert.vue";
import Badge from "@/modules/bootstrap/Badge.vue";
import Button from "@/modules/bootstrap/Button.vue";
import ButtonGroup from "@/modules/bootstrap/ButtonGroup.vue";
import ButtonToolbar from "@/modules/bootstrap/ButtonToolbar.vue";
import Modal from "@/modules/bootstrap/Modal.vue";
import ToggleButton from "@/modules/bootstrap/ToggleButton.vue";
import Offcanvas from "@/modules/bootstrap/Offcanvas.vue";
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
      <Button color="danger" class="position-relative"
        >Button 4<Badge
          bg-color="light"
          color="danger"
          class="position-absolute top-0 start-100 translate-middle"
          >13</Badge
        ></Button
      >
    </ButtonGroup>
  </ButtonToolbar>
  <Alert>
    <h4 class="alert-heading">Title Here</h4>
    Hello I am an <a href="#" class="alert-link" @click.prevent.stop>alert</a>
  </Alert>
  <Alert color="danger">
    <h4 class="alert-heading">Title Here</h4>
    Hello I am an <a href="#" class="alert-link" @click.prevent.stop>alert</a>
  </Alert>
  <Alert color="warning" dismiss>
    <h4 class="alert-heading">Title Here</h4>
    Hello I am an <a href="#" class="alert-link" @click.prevent.stop>alert</a>
  </Alert>
  <Alert color="info" dismiss>
    Hello I am an <a href="#" class="alert-link" @click.prevent.stop>alert</a>
  </Alert>
  <ToggleButton color="success">
    <span>Click Me</span>
    <template #content="{ element, closed }">
      <Modal
        title="Modal Title"
        :ref="element"
        @closed="closed"
        fullscreen="lg"
        no-footer
      >
        <p>Modal Content...</p>
      </Modal>
    </template>
  </ToggleButton>
  <ToggleButton color="warning" outline>
    <span>Open Start</span>
    <template #content="{ element, closed }">
      <Offcanvas
        title="Title Here..."
        :ref="element"
        @closed="closed"
        placement="start"
      >
        <p>Offcanavs Content...</p>
      </Offcanvas>
    </template>
  </ToggleButton>
  <ToggleButton color="warning" outline>
    <span>Open End</span>
    <template #content="{ element, closed }">
      <Offcanvas
        title="Title Here..."
        :ref="element"
        @closed="closed"
        placement="end"
      >
        <p>Offcanavs Content...</p>
      </Offcanvas>
    </template>
  </ToggleButton>
</template>
<style scoped lang="scss">
div {
  color: blue;
}
</style>
