<script lang="ts" setup>
import { getCurrentInstance, onMounted } from "vue";
import { Field } from "../../lib/field";
import Label from "./Label.vue";
import Error from "./Error.vue";

defineOptions({
  inheritAttrs: false,
});

type Slots = {
  default: any;
  label: any;
};

defineSlots<Slots>();

type Props = {
  field: Field;
  noLabel?: boolean;
};

const { field, noLabel = false } = defineProps<Props>();

const instance: any = getCurrentInstance();

field?.events.afterValidate.listen(() => {
  instance?.proxy?.$forceUpdate();
});

onMounted(() => {
  if (field && instance) {
    field.component = instance;
  }
});
</script>
<template>
  <div
    v-if="field"
    class="field-wrapper"
    :class="{ [`field-wrapper-${field.name}`]: true }"
    v-bind="$attrs"
  >
    <slot v-if="field && !noLabel" name="label">
      <Label :field="field" />
    </slot>
    <div class="input">
      <slot />
    </div>
    <Error v-if="field && field.hasErrors" :field="field" />
  </div>
</template>

