<script setup lang="ts">
import Offcanvas from "@/modules/bootstrap/components/Offcanvas.vue";
import ToggleButton from "@/modules/bootstrap/components/ToggleButton.vue";
import { ref, onMounted, getCurrentInstance } from "vue";

defineOptions({
  inheritAttrs: false,
});

type Slots = {
  default: any;
  button: any;
  title: any;
};
defineSlots<Slots>();

const instance = getCurrentInstance();

const active = ref<boolean>(false);

const open = () => {
  active.value = true;
};

const close = () => {
  active.value = false;
};

const theme = ref<any>(null);

onMounted(() => {
  theme.value = document.documentElement.dataset.bsTheme;
  instance!.vnode!.el!.parentNode.host.dataset["bsTheme"] =
    document.documentElement.dataset.bsTheme;
  instance!.vnode!.el!.parentNode.host.shadowRoot.appendChild(
    document.querySelector("#main-css")?.cloneNode()
  );
});
</script>
<template>
  <ToggleButton @open="open" @close="close">
    <template #default>
      <slot name="button"></slot>
    </template>
    <template v-if="active" #content="{ element, closed }">
      <Offcanvas
        :ref="element"
        @closed="closed"
        v-bind="$attrs"
        native
        :class="{
          'dark': theme === 'dark',
        }"
      >
        <template #title>
          <slot name="title"></slot>
        </template>
        <slot></slot>
      </Offcanvas>
    </template>
  </ToggleButton>
</template>
<style lang="scss">
.dark {
  .btn-close {
    filter: var(--bs-btn-close-white-filter);
  }
}
</style>
