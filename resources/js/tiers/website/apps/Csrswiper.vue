<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Swiper from 'swiper';
import { api } from "@/lib/api";
import { Navigation, Autoplay } from 'swiper/modules';
import { successToast } from "@/modules/bootstrap/lib/toast"
import $ from 'jQuery';

import 'swiper/css';
import 'swiper/css/navigation';

type Props = {
    contents: any
};
const { contents } = defineProps<Props>();

const swiper = ref<any>(null)
const csrSwiper = ref<any>(null);




onMounted(() => {
    console.log(contents)
    swiper.value = new Swiper(csrSwiper.value, {
        modules: [Navigation, Autoplay],
        slidesPerView: 4,
        spaceBetween: 10,
        loop: false,
        speed: 500,
        effect: 'fade',
        breakpoints: {
            0: {
                slidesPerView: 1,
            },

            575: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 10,
            },
            992: {
                slidesPerView: 3,
                spaceBetween: 10,
            },
            1200: {
                slidesPerView: 4,
                spaceBetween: 10,
            }
        },
        navigation: {
            nextEl: '.ourpeople-swiper-button-next',
            prevEl: '.ourpeople-swiper-button-prev',
        },
        scrollbar: {
            el: '.swiper-scrollbar',
        },
    });


})
</script>

<template>
    <div class="ourpeople-swiper-row row">
        <div
            ref="csrSwiper"
            class="swiper ourpeopleswiper-swiper col-lg-10 col-md-10 col-sm-9"
        >
            <div class="swiper-wrapper">
                <template v-for="(person, i) in contents">
                    <div class="swiper-slide">

                    </div>
                </template>
            </div>
        </div>
        <div class="ourpeople-swiper-right col-lg-2 col-md-2 col-sm-3">
            <div class="swiper-arrows-holder ">
                <div class="ourpeople-swiper-button-next swiper-button-next swiper-arrow">
                </div>
                <div class="ourpeople-swiper-button-prev swiper-button-prev swiper-arrow">
                </div>
            </div>
        </div>
    </div>
</template>
