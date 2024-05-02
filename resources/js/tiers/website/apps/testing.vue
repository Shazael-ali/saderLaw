<script
    setup
    lang="ts"
>
import { Splide, SplideSlide } from "@splidejs/vue-splide"
// import "@splidejs/vue-splide/css"
// import "@splidejs/vue-splide/css/core"

type Props = {
    content: any[]
    news: any
    insight: any
}

const { content, news, insight } = defineProps<Props>()

</script>
<style lang="scss">
@import "@scss/bootstrap";
</style>




<template>
    <Splide
        :has-track="false"
        aria-label='{"
        type":"loop","perPage":1
        ,"autoplay":true
        ,"interval": 5000
        , "arrows":false ,
        "pauseOnHover":false,
         "disableOnInteraction":false}"'
    >
        <SplideTrack>
            <SplideSlide>shaza</SplideSlide>
            <SplideSlide>amar</SplideSlide>
        </SplideTrack>


        <div class="
        splide__arrows">
            <button class="splide__arrow splide__arrow--prev">Prev</button>
            <button class="splide__arrow splide__arrow--next">Next</button>
        </div>
    </Splide>
</template>
