<script
    setup
    lang="ts"
>

// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';


type Props = {
    content: any[];
    news: any[];
    insight: any[];
};
const { content, news, insight } = defineProps<Props>();


console.log(content);
// console.log(news.attrs);
// console.log(insight.attrs);

</script>
<style lang="scss">
@import "swiper/swiper-bundle.css";
@import "swiper/css";
@import "@scss/config";
@import "@scss/mixins/responsive";




.swiper {
    width: 25%;
    height: 25%;
    overflow: visible;
    margin-left: 0;
    margin-right: 0;
}

.swiper-slide img {
    width: 100%;
    height: 100%;
}
</style>

<template>
    <Swiper :space-between="10">
        <SwiperSlide v-for="item in content">

            <div class="">
                <img
                    :src="item.attrs.profile_image.url"
                    alt=""
                >
            </div>



        </SwiperSlide>
    </Swiper>

</template>
