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
    width: 400px;
    height: 400px;
    overflow: visible;
}

.swiper-slide img {
    width: 100%;
    height: 100%;
}
</style>

<template>
    <Swiper>
        <SwiperSlide v-for="item in content">
            <img
                :src="item.attrs.first_image.url"
                alt=""
            >
        </SwiperSlide>
    </Swiper>

</template>
