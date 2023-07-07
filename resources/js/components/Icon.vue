<script setup lang="ts">
import { NumberRange } from "@/lib/helper/types";
// import SvgIcon from "@jamescoyle/vue-icon";
import { computed } from "vue";

type Props = {
  path: string;
  type?: "mdi" | "simple-icons";
  size?: string | number;
  viewbox?: string;
  flip?: "none" | "horizontal" | "vertical" | "both";
  rotate?: NumberRange<-360, 360>;
};

const {
  path,
  type = "mdi",
  size = 24,
  viewbox = "0 0 24 24",
  flip = "none",
  rotate = 0,
} = defineProps<Props>();

const types = {
  mdi: {
    size: 24,
    viewbox: "0 0 24 24",
  },
  "simple-icons": {
    size: 24,
    viewbox: "0 0 24 24",
  },
  default: {
    size: 0,
    viewbox: "0 0 0 0",
  },
};

const styles = computed(() => ({
  "--sx": ["both", "horizontal"].includes(flip) ? "-1" : "1",
  "--sy": ["both", "vertical"].includes(flip) ? "-1" : "1",
  "--r": isNaN(rotate) ? rotate : rotate + "deg",
}));

const defaults = computed(() => types[type] || types.default);
const sizeValue = computed(() => size || defaults.value.size);
const viewboxValue = computed(() => viewbox || defaults.value.viewbox);
</script>
<template>
  <svg
    :width="sizeValue"
    :height="sizeValue"
    :viewBox="viewboxValue"
    :style="styles"
    v-bind="$attrs"
  >
    <path :d="path" />
  </svg>
</template>
<style scoped lang="scss">
svg {
	transform: rotate(var(--r, 0deg)) scale(var(--sx, 1), var(--sy, 1));
}

path {
	fill: currentColor;
}
</style>
