<script setup lang="ts">
import { getCurrentInstance, computed } from "vue";

const instance = getCurrentInstance();
const type = computed(
  () => instance?.parent?.subTree?.type?.toString?.()?.toLowerCase?.() ?? null
);
</script>
<template>
  <template v-if="type === 'ul'">
    <li>
      <a class="dropdown-item" href="#" v-bind="$attrs">
        <slot></slot>
      </a>
    </li>
  </template>
  <template v-if="type === 'div'">
    <a class="dropdown-item" href="#" v-bind="$attrs">
      <slot></slot>
    </a>
  </template>
</template>
