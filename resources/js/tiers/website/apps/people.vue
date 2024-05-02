<script
    setup
    lang="ts"
>
import { computed } from 'vue';
import { Splide, SplideSlide } from "@splidejs/vue-splide"
import "@splidejs/vue-splide/css"
import "@splidejs/vue-splide/css/core"

type Props = {
    content: any[]
    news: any
    insight: any
}

const { content, news, insight } = defineProps<Props>()

console.log('Content:', content); // Check if the content is correctly passed

const filteredContent = computed(() => {
    return content.filter(item => item.attrs.check === '1');
});

console.log('Filtered Content:', filteredContent.value);
</script>
<style lang="scss">
@import "@scss/bootstrap";

.imageSlide {
    @include xs {
        width: 100% !important;
    }
}
</style>

<template>
    <Splide data-splide='{"type":"loop","perPage":4

  , "arrows": true ,
        "pauseOnHover": false,  "disableOnInteraction": false ,"pagination": false,"gap":10}'>



        <SplideSlide
            v-for="item  in filteredContent"
            :key="item.id"
            class="imageSlide"
        >
            <img
                :src="item.attrs.profile_image.url"
                alt=""
            >
            <div>{{ item.attrs.name }}</div>


        </SplideSlide>



    </Splide>

</template>
