<script setup lang="ts">
import intlTelInput from "intl-tel-input";
import { GroupSlots } from "@/modules/form/components/base/FieldWrapper.vue";
import { Field } from "@/modules/form/lib/field";
import StringInput from "@/modules/form/components/StringInput.vue";
import { ref, onMounted, computed, onUnmounted } from "vue";
import { isDark } from "@/modules/theme";

defineOptions({
  inheritAttrs: false,
});

defineSlots<GroupSlots>();

type Props = {
  field: Field;
  noLabel?: boolean;
  placeholder?: string;
  iti?: any;
};
const props = defineProps<Props>();

const {
  field,
  noLabel = false,
  placeholder = props.field.label,
  iti = {},
} = props;

const element = ref<any>(null);
const instance = ref<any>(null);

const input = computed(() => element.value.input());

const onChange = (e: any) => {
  field.update(instance.value.getNumber());
};

const setCountry = (countryCode: string) => {
    instance.value.setCountry(countryCode);
    field.update(instance.value.getNumber());
}
defineExpose({ setCountry });

onMounted(() => {
  instance.value = intlTelInput(input.value, {
    utilsScript:
      "https://cdn.jsdelivr.net/npm/intl-tel-input/build/js/utils.js",
    ...iti,
  });
  input.value.addEventListener("countrychange", onChange);
});

onUnmounted(() => {
  input.value.removeEventListener("countrychange", onChange);
  instance.value?.destroy?.();
});
</script>
<template>
  <div :class="{ dark: isDark() }">
    <StringInput
      ref="element"
      type="tel"
      :field="field"
      :no-label="noLabel"
      :placeholder="placeholder"
    >
      <template v-for="(_, slot) in $slots" v-slot:[slot]="scope">
        <slot :name="slot" v-bind="{ ...scope }" />
      </template>
    </StringInput>
  </div>
</template>
<style lang="scss">
@import "@scss/bootstrap";

$flagsImagePath: "../../images/flags/";

@import "intl-tel-input/src/css/intlTelInput.scss";

.iti {
  width: 100%;
  display: block;
}

.dark {
  .iti__flag-container {
    .iti__selected-flag {
      .iti__arrow {
        border-top-color: $white;
      }
    }
    .iti__country-list {
      background-color: $gray-9;
      border-color: $gray-7;
      border-radius: var(--bs-border-radius);
      margin-top: 5px;
      box-shadow: 0 3px 6px rgba($black, 0.16);
      max-width: 350px;

      .iti__divider {
        border-bottom-color: $gray-7;
      }
    }
  }
}
</style>
