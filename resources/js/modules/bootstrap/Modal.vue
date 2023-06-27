<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { ModalSize, ModalFullscreen } from "./types";
import CloseButton from "./CloseButton.vue";
import Modal from "bootstrap/js/src/modal";

defineOptions({
  inheritAttrs: false,
});

type Slots = {
  default?: any;
  title?: any;
  buttons?: any;
};
defineSlots<Slots>();

type Props = {
  title?: null | string;
  center?: boolean;
  scrollable?: boolean;
  size?: ModalSize;
  fullscreen?: ModalFullscreen;
  backdrop?: boolean | "static";
  focus?: boolean;
  keyboard?: boolean;
  noHeader?: boolean;
  noFooter?: boolean;
};
const {
  title = null,
  center = false,
  scrollable = false,
  size = null,
  fullscreen = false,
  backdrop = "static",
  focus = false,
  keyboard = false,
  noHeader = false,
  noFooter = false,
} = defineProps<Props>();

const modalRef = ref<any>(null);
const modal = ref<any>(null);

type Emits = {
  close: any;
  closed: any;
  prevented: any;
  open: any;
  opened: any;
};
const emit = defineEmits<Emits>();

const onClose = (e) => {
  emit("close", e);
};

const onClosed = (e) => {
  emit("closed", e);
};

const onPrevented = (e) => {
  emit("prevented", e);
};

const onOpen = (e) => {
  emit("open", e);
};

const onOpened = (e) => {
  emit("opened", e);
};

const create = () => {
  modal.value = new Modal(modalRef.value, {
    backdrop,
    focus,
    keyboard,
  });
  modalRef.value.addEventListener("hide.bs.modal", onClose);
  modalRef.value.addEventListener("hidden.bs.modal", onClosed);
  modalRef.value.addEventListener("hidePrevented.bs.modal", onPrevented);
  modalRef.value.addEventListener("show.bs.modal", onOpen);
  modalRef.value.addEventListener("shown.bs.modal", onOpened);
};

const open = () => {
  modal.value?.show?.();
};

const close = () => {
  modal.value?.hide?.();
};

const dispose = () => {
  modalRef.value.removeEventListener("hide.bs.modal", onClose);
  modalRef.value.removeEventListener("hidden.bs.modal", onClosed);
  modalRef.value.removeEventListener("hidePrevented.bs.modal", onPrevented);
  modalRef.value.removeEventListener("show.bs.modal", onOpen);
  modalRef.value.removeEventListener("shown.bs.modal", onOpened);
  modalRef.value?.dispose?.();
};

const update = () => {
  modal.value?.handleUpdate?.();
};

defineExpose({ open, close, dispose, update });

onMounted(() => {
  create();
});

onUnmounted(() => {
  dispose();
});
</script>
<template>
  <Teleport to="body">
    <div ref="modalRef" class="modal fade" tabindex="-1" v-bind="$attrs">
      <div
        class="modal-dialog"
        :class="{
          'modal-dialog-centered': center,
          'modal-dialog-scrollable': scrollable,
          ...(size ? { [`modal-${size}`]: true } : {}),
          ...(fullscreen
            ? {
                [`modal-fullscreen${
                  typeof fullscreen === 'string' ? `-${fullscreen}-down` : ''
                }`]: true,
              }
            : {}),
        }"
      >
        <div class="modal-content">
          <div v-if="!noHeader" class="modal-header">
            <slot name="header">
              <h5 class="modal-title">{{ title }}</h5>
            </slot>
            <CloseButton data-bs-dismiss="modal" aria-label="Close" />
          </div>
          <div class="modal-body">
            <slot></slot>
          </div>
          <div v-if="!noFooter" class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>
            <slot name="buttons"></slot>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
<style scoped lang="scss">
@use "@scss/bootstrap/base" as *;
@import "@node_modules/bootstrap/scss/modal";
</style>
