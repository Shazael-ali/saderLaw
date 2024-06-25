<script
    setup
    lang="ts"
>
import { onMounted } from "vue"
import { Splide, SplideSlide } from "@splidejs/vue-splide"
import "@splidejs/vue-splide/css"
import "@splidejs/vue-splide/css/core"

type Props = {
    content: any[]
    news: any
    insight: any
}

const { content } = defineProps<Props>()
import AOS from "aos";

onMounted(() => {
    AOS.init();
})

</script>
<template>

    <Splide data-splide='{"type":"loop","perPage":1
        ,"autoplay":true
        ,"interval":
        7000  , "arrows": false ,
        "pauseOnHover": false,  "disableOnInteraction": false}'>
        <SplideSlide v-for="item in content">

            <img
                :src="item.attrs.first_image.url"
                alt="coursel image"
                class="home-banner"
            />

            <div class="container">
                <div class="banner-section ">

                    <div class="banner-title">{{ item.attrs.string }}</div>
                    <div class="banner-sub-title">{{ item.attrs.text }}</div>
                    <div class="banner-sub-title">{{ item.attrs.sub_text }}</div>

                </div>
            </div>



        </SplideSlide>
    </Splide>

</template>
<style lang="scss">
@import "@scss/bootstrap";

.splide__slide {
    overflow: hidden;
    position: relative;

    img {
        width: 100%;
        background-size: cover;
    }

    @include max-screen(1400px) {
        .home-banner {
            height: 764px;
            object-fit: cover;
        }
    }

    @include max-screen(975px) {
        .home-banner {
            height: 789px;
            object-fit: cover;
        }

    }

    @include xs {
        .home-banner {
            height: 550px;
            object-fit: cover;
        }
    }

    &.is-active {
        .home-banner {
            @include inline-animation(10s, infinite, ease-out, alternate, both) {
                0% {
                    transform: scale(1) translateY(0);
                    transform-origin: 50% 16%;
                }

                100% {
                    transform: scale(1.1) translateY(-15px);
                    transform-origin: top;
                }
            }
        }

    }
}

.splide__pagination {
    bottom: 9%;
    z-index: 20;
}

.splide__pagination__page {
    background: $info;
    border: 0;
    border-radius: 50%;
    display: inline-block;
    height: 8px;
    margin: 2px;
    padding: 0;
    position: relative;
    transition: transform .2s linear;
    width: 8px;
}

.splide__pagination__page.is-active {
    background: $primary;
}

.banner-section {
    position: absolute;
    width: 100%;
    padding: 103px;
    top: 78%;
    left: 50%;
    display: flex;
    text-align: center;
    transform: translate(-50%, -50%);
    align-items: flex-start;

    @include max-screen(740px) {
        top: 62%;
        padding: 22px;
        display: flex;
        align-items: center;
    }

    .banner-title {
        color: $primary;
        font-weight: 600;
        font-size: 37px;

        @include xs {
            font-size: 22px !important;
        }
    }

    .banner-title,
    .banner-sub-title {
        background-color: $light-gray;
        padding: 0 10px;
        border-radius: 10px;
        font-size: 32px;
        margin-bottom: 5px;

        @include max-screen(975px) {
            font-size: 28px;
        }

        @include xs {
            font-size: 18px;
        }
    }
}

.text-vue {
    background-color: $white;
    padding: 0 10px;
    border-radius: 10px;
    font-size: 35px;
    margin-bottom: 5px;
    width: fit-content;
}

.title-vue {
    color: $primary;
    font-weight: 600;
}
</style>
