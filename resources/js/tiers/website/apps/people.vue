<script
    setup
    lang="ts"
>
import { Splide, SplideSlide } from "@splidejs/vue-splide"
import "@splidejs/vue-splide/css"
import "@splidejs/vue-splide/css/core"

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
    <Splide data-splide='{"type":"loop","perPage":4
        ,"autoplay":true
        ,"interval":
        5000  , "arrows": true ,
        "pauseOnHover": false,  "disableOnInteraction": false}'>
        <SplideSlide v-for="item in content">
            <img
                :src="item.attrs.first_image.url"
                alt="coursel image"
                class="home-banner"
            />
            <div style="">
                <div class="banner-section">
                    <div class="banner-title">{{ item.attrs.string }}</div>
                    <div class="banner-sub-title">{{ item.attrs.text }}</div>
                    <div class="banner-sub-title">{{ item.attrs.sub_text }}</div>
                </div>
            </div>

        </SplideSlide>
    </Splide>
</template>
