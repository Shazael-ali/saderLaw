<script setup lang="ts">
import { rgbaToHex, sortHexColors } from "@/lib/helper/strings";
import { ImageData } from "@/modules/upload/lib/types";
import { computed, ref } from "vue";

type Props = {
  meta: string;
};
const props = defineProps<Props>();

const meta: ImageData = JSON.parse(props.meta);

const wrapper = ref<any>(null);

const gradient = computed(() => {
  if (meta?.palette) {
    const palette = sortHexColors(meta?.palette.map(rgbaToHex)).reverse();
    const c: any = [];
    const l = palette.length - 1;
    palette.forEach((color, i) => {
      let per = (i * 100) / l;
      c.push(`${color.hex} ${per}%`);
    });
    return `radial-gradient(farthest-corner at center,${c.join(", ")})`;
  }
  return "#fff";
});

const width = computed(() => {
  if (wrapper.value) {
    const w = parseInt(meta?.width ?? "0");
    if (w < wrapper.value.offsetWidth) {
      return `${w}px`;
    }
    return `${wrapper.value.offsetWidth}px`;
  }
  return "auto";
});

const height = computed(() => {
  if (wrapper.value) {
    const h = parseInt(meta?.height ?? "0");
    const w = parseInt(meta?.width ?? "0");
    if (h > 0 && w > 0) {
      if (w < wrapper.value.offsetWidth) {
        return `${h}px`;
      }
      return `${Math.ceil((wrapper.value.offsetWidth * h) / w)}px`;
    }
  }
  return "auto";
});

const error = () => {
  wrapper.value?.remove?.();
};
</script>
<template>
  <figure
    ref="wrapper"
    class="figure image"
    :style="{ background: gradient, width, height, margin: 0 }"
  >
    <img
      :src="meta?.url"
      class="figure-img img-fluid"
      :alt="meta?.size"
      loading="lazy"
      @error="error"
      style="max-width:100%;"
    />
  </figure>
</template>
