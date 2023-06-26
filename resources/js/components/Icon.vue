<script setup lang="ts">
import SvgIcon from "@jamescoyle/vue-icon";

type Props = {
  name: string;
};

const { name } = defineProps<Props>();
</script>
<template>
  <svg-icon type="mdi" :path="name"></svg-icon>
</template>
