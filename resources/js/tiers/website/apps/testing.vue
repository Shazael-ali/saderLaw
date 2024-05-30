<script
    setup
    lang="ts"
>
import { onMounted, computed, ref } from 'vue';
import { Splide, SplideSlide } from "@splidejs/vue-splide"
import "@splidejs/vue-splide/css"
import "@splidejs/vue-splide/css/core"

import AOS from "aos";

onMounted(() => {
    AOS.init();
})

type Props = {
    content: any
    url: any
    date: string

}

const { content, url } = defineProps<Props>()

console.log('Content:', content);
console.log(content.attrs);

</script>


<template>

    <div>shaza</div>
    <li v-for="item in content">
        shaza
    </li>


</template>
