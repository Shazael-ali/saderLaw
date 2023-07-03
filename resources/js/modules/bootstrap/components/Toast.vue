<script setup lang="ts">
import { computed } from "vue";
import { ToastPosition } from "../types";
import CloseButton from "./CloseButton.vue";

type Props = {
  position?: ToastPosition;
};

const { position = "bottom-end" } = defineProps<Props>();

const containerId = computed(() => `container-${position}`);

const createContainer = () => {
  if (!document.querySelector(`#${containerId.value}`)) {
    const parts = position.split("-");
    const middle: any =
      position === "center"
        ? "translate-middle"
        : parts[0] === "center"
        ? "translate-middle-y"
        : parts[1] === "center"
        ? "translate-middle-x"
        : null;
    let y = parts[0];
    if (y === "center") {
      y = "top-50";
    } else {
      y = `${y}-0`;
    }

    let x = parts[1];
    if (!x || x === "center") {
      x = "start-50";
    } else {
      x = `${x}-0`;
    }

    const container = document.createElement("div");
    container.setAttribute("id", containerId.value);
    container.classList.add(
      "toast-container",
      "position-fixed",
      x,
      y,
      middle,
      "p-3"
    );
    document.body.appendChild(container);
  }
};

createContainer();
</script>
<template>
  <Teleport :to="`#${containerId}`">
    <div
      class="toast show"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div class="toast-header">
        <!-- <img src="..." class="rounded me-2" alt="..." /> -->
        <strong class="me-auto">Bootstrap</strong>
        <small>11 mins ago</small>
        <CloseButton data-bs-dismiss="toast" />
      </div>
      <div class="toast-body">Hello, world! This is a toast message.</div>
    </div>
  </Teleport>
</template>
<style lang="scss">
@use "@scss/bootstrap/components/toasts" as *;
</style>
