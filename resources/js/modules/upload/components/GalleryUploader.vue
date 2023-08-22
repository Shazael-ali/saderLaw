<script setup lang="ts">
import { ref } from "vue";
import { Fancybox } from "@/lib/fancybox";
import ImageUploader from "./ImageUploader.vue";

type Accept = "image/jpeg" | "image/png" | "image/webp";

interface Props {
  list?: any;
  section?: string;
  crop?: boolean;
  aspectRatio?: number | false | undefined;
  accept?: Array<Accept> | Accept;
  width?: number | null;
  height?: number | null;
  max?: number | false;
  direction?: "row" | "column";
}

const {
  list = [],
  section = "gallery",
  crop = false,
  aspectRatio = false,
  accept = "image/jpeg",
  width = null,
  height = null,
  max = false,
  direction = "row",
} = defineProps<Props>();

const items = ref<any>(list || []);
const version = ref<number>(0);

const emit = defineEmits(["touch", "blur", "update", "remove", "view"]);

const update = (image: any) => {
  items.value.push(image);
  version.value++;
  emit("update", items.value, image);
};

const touch = (type, data) => {
  emit("touch", items.value, type, data);
};

const blur = (base64) => {
  emit("blur", items.value, base64);
};

const remove = (i: number) => {
  const image = items.value[i];
  items.value.splice(i, 1);
  items.value = items.value.filter((item) => item);
  version.value++;
  emit("update", items.value, image);
  emit("remove", items.value, image);
};

const view = (index: number) => {
  const fancybox = Fancybox.show(
    items.value?.map((image: any) => {
      return {
        src: image?.url ?? image,
        type: "image",
        caption:
          typeof image.value === "object"
            ? `Size: <span class="text-primary">${image.value.size}</span>, Dimension: <span class="text-primary">${image.value.width}x${image.value.height}</span>, Bits: <span class="text-primary">${image.value.bits}</span>, Mime: <span class="text-primary">${image.value.mime}</span>`
            : null,
      };
    }),
    {
      startIndex: index,
    }
  );
  emit("view", fancybox);
};
</script>
<style scoped lang="scss">
.gallery {
  display: flex;
  flex-direction: v-bind(direction);
  flex-wrap: wrap;
  gap: 10px;
  width: 100%;
}
</style>
<template>
  <div class="gallery" :key="version" v-bind="$attrs">
    <template v-for="(item, i) in items" :key="i">
      <ImageUploader
        v-if="item"
        :accept="accept"
        :aspect-ratio="aspectRatio"
        :crop="crop"
        :height="height"
        :section="section"
        :width="width"
        :url="item"
        :gallery="i"
        @add="touch"
        @image="update"
        @done="blur"
        @remove="() => remove(i)"
        @view="view"
      ></ImageUploader>
    </template>
    <template v-if="!max || (max && items.length < max)">
      <ImageUploader
        :accept="accept"
        :aspect-ratio="aspectRatio"
        :crop="crop"
        :height="height"
        :section="section"
        :width="width"
        @add="touch"
        @image="update"
        @done="blur"
      ></ImageUploader>
    </template>
  </div>
</template>
