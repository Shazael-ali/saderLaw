<script setup lang="ts">
import { ref, watch } from "vue";
import { ProgressColor } from "./types";

type Props = {
  value: number;
  min?: number;
  max?: number;
  height?: string;
  color?: ProgressColor;
};

const {
    value,
  min = 0,
  max = 100,
  height = "1rem",
  color = "primary",
} = defineProps<Props>();

const progress = ref<number>(value);

watch(
  () => value,
  (newValue: number) => {
    progress.value = newValue;
  }
);
</script>
<template>
  <div
    class="progress"
    role="progressbar"
    aria-label="Basic example"
    :aria-valuenow="progress"
    :aria-valuemin="min"
    :aria-valuemax="max"
    :style="{ height }"
  >
    <div
      class="progress-bar overflow-visible"
      :class="{ [`bg-${color}`]: true }"
      :style="{ width: `${progress}%` }"
    >
      <slot :progress="progress"></slot>
    </div>
  </div>
</template>
<style lang="scss">
@use "@scss/bootstrap/base" as *;
@import "@node_modules/bootstrap/scss/progress";
</style>
