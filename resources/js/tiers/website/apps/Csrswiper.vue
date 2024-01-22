<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Swiper from 'swiper';
import { Navigation, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

type Props = {
    contents: any
};
const { contents } = defineProps<Props>();

const swiper = ref<any>(null)
const csrSwiper = ref<any>(null);




onMounted(() => {
    swiper.value = new Swiper(csrSwiper.value, {
        modules: [Navigation, Autoplay],
        slidesPerView: 1,
        loop: true,
        speed: 500,
        effect: 'fade',
        autoplay: true,
        navigation: {
            nextEl: '.csr-swiper-button-next',
            prevEl: '.csr-swiper-button-prev',
        },
    });


})
</script>

<template>
    <div class="csr-swiper-row row">
        <div
            ref="csrSwiper"
            class="swiper csrswiper-swiper col-lg-10 col-md-10 col-sm-9"
        >
            <div class="swiper-wrapper">
                <template v-for="(csr, i) in  contents ">
                    <div class="swiper-slide">
                        <div class="csr-image-holder">
                            <img
                                :src="csr.attrs.image.url"
                                alt=""
                            >
                        </div>
                        <div class="csr-content">
                            <div class="csr-title bold-text">
                                {{ csr.local.title }}
                            </div>
                            <div class="csr-excerpt thin-text">
                                {{ csr.local.excerpt }}
                            </div>
                            <a
                                class='site-button'
                                href="http://"
                            >
                                <p>LEARN MORE</p>
                            </a>
                        </div>
                    </div>
                </template>
            </div>
        </div>
        <div class="
                            csr-swiper-right
                            col-lg-2
                            col-md-2
                            col-sm-3">
            <div class="swiper-arrows-holder ">
                <div class="csr-swiper-button-next swiper-button-next swiper-arrow">
                </div>
                <div class="csr-swiper-button-prev swiper-button-prev swiper-arrow">
                </div>
            </div>
        </div>
    </div>
</template>
