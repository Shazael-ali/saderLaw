
<script setup lang="ts">
import Search from '@/components/Search.vue';
import { ref, onMounted } from "vue";
import { metadata } from '@/lib/metadata';
import Icon from "@/components/Icon.vue";
import { mdiMagnify } from "@mdi/js";

const keyword = ref<string>("");
const search = () => {
}

const clear = () => {
    keyword.value = ""
}

// const handleDivClick = (event) => {
//     event.stopPropagation(); // Prevent the click from reaching the window
// };

onMounted(() => {
})
</script>
<script>

</script>
<template>
    <Search
        v-model="keyword"
        @search="search"
        @clear="clear"
    />
</template>
