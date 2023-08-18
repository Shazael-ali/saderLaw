<script setup lang="ts">
import type { Props } from '@/components/Icon.vue';
import * as Icons from '@mdi/js';
import Icon from '@/components/Icon.vue';

const props = defineProps<Props>();
props.path = Icons[props.path] ?? props.path;
</script>
<template>
    <Icon v-bind="{...props,...$attrs}" />
</template>
