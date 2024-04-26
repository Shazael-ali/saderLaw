<script
    setup
    lang="ts"
>
import { onMounted, ref } from 'vue';
const status = ref<Boolean>(true)
type Props = {
    content: any;
};
const { content } = defineProps<Props>();

const toggle = () => {
    status.value = !(status.value);
}

onMounted(() => {
})
</script>
<style language="scss"></style>
<template>
    <button @click="toggle()">vlivkkkk</button>
    <template v-if="status">
        <h1>{{ content }}</h1>
    </template>
    <template v-else>
        ma fi chi
    </template>
    <h1>{{ status }}</h1>

</template>
