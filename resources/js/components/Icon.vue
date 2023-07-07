<script setup lang="ts">
import { NumberRange } from "@/lib/helper/types";
import SvgIcon from "@jamescoyle/vue-icon";

type Props = {
  name: string;
  size?: number;
  viewbox?: string;
  flip?: null | "horizontal" | "vertical" | "both";
  rotate?: NumberRange<0, 360>;
};

const {
  name,
  size = 24,
  viewbox = "0 0 24 24",
  flip = null,
  rotate = "0deg",
} = defineProps<Props>();
</script>
<template>
  <svg-icon
    type="mdi"
    :path="name"
    :size="size"
    :viewbox="viewbox"
    :flip="flip"
    :rotate="`${rotate}deg`"
  ></svg-icon>
</template>
