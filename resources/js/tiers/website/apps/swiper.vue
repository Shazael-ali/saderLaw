<script
    setup
    lang="ts"
>
import { computed } from 'vue';

import { Swiper, SwiperSlide } from 'swiper/vue';

import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';



type Props = {
    content: any;
    news: any[];
    insight: any[];
};
const { content, news, insight } = defineProps<Props>();


console.log(content);

console.log('Content:', content); // Check if the content is correctly passed

const filteredContent = computed(() => {
    return content.filter(item => item.attrs.check === '1');
});

console.log('Filtered Content:', filteredContent.value);

</script>
<style lang="scss">
@import "swiper/css";





.swiper {
    // width: 25%;
    height: 25%;
    overflow: visible;
    //     margin-left: 0;
    //     margin-right: 0;
}

.swiper-slide {
    width: 300px !important;
}

.swiper-slide img {
    width: 100%;
    height: 50%;
}
</style>

<template>



    <Swiper
        :slides-per-view="3"
        :loop="false"
        :space-between="20"
        :modules="[Navigation, Pagination]"
        navigation
    >
        <SwiperSlide
            v-for="item in filteredContent"
            :key="item.id"
        >
            <img
                :src="item.attrs.profile_image.url"
                alt=""
            >
            <div>{{ item.attrs.name }}</div>
        </SwiperSlide>
    </Swiper>



</template>
