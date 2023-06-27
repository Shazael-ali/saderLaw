<script setup lang="ts">
import { ref } from 'vue';
import { ModalSize, ModalFullscreen } from './types';

declare var document: any;

defineOptions({
  inheritAttrs: false,
});

type Slots = {
  default?: any;
  title?: any;
  buttons?: any;
};

const slots = defineSlots<Slots>();

type Props = {
  title?: null | string;
  center?: boolean;
  scrollable?: boolean;
  size?: ModalSize;
  fullscreen?: ModalFullscreen;
};

const {
  title = null,
  center = false,
  scrollable = false,
  size = null,
  fullscreen = false,
} = defineProps<Props>();

const modalRef = ref<any>(null)
const modal = ref<any>(null)

</script>
<template>
  <Teleport :to="document.body">
    <div ref="modalRef" class="modal fade" tabindex="-1" v-bind="$attrs">
      <div
        class="modal-dialog"
        :class="{
          'modal-dialog-centered': center,
          'modal-dialog-scrollable': scrollable,
          ...(size?{[`modal-${size}`] : true}:{}),
          ...(fullscreen?{[`modal-fullscreen${typeof fullscreen === 'string'?`-${fullscreen}-down`:''}`] : true}:{}),
        }"
      >
        <div class="modal-content">
          <div class="modal-header">
            <slot name="header">
              <h5 class="modal-title">{{ title }}</h5>
            </slot>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <slot></slot>
          </div>
          <div class="modal-footer">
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
