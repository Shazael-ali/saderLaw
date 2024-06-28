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

}

const { content, url } = defineProps<Props>()

console.log('Content:', content);

const splide = ref();

const slideLeft = () => {
    splide.value.go('-1');
};
const slideRight = () => {
    splide.value.go('+1');

};
</script>
<template>
    <div class="splide-project">
        <Splide
            ref="splide"
            data-splide='{"type":"loop","perPage":1, "arrows": false ,"pauseOnHover": false,  "disableOnInteraction": false ,"pagination": false,"gap":8}'
            class="width-splide"
        >
            <SplideSlide
                v-for="item  in content"
                :key="item.id"
            >
                <div class="col-md-12">
                    <div class="testimonials-section">
                        <div class="double-quots"></div>


                        <div class="section">

                            <p
                                class="paragrah"
                                data-aos="fade-right"
                                data-aos-duration="1500"
                            >{{ item.local.excerpt }}</p>
                            <p class="author">{{ item.local.attrs.author }}</p>
                        </div>
                    </div>
                </div>
            </SplideSlide>
        </Splide>
        <div class="container-arrow">
            <div class="arrow">
                <div class="pagination">
                    <div
                        class="arrow-left"
                        @click="slideLeft()"
                    ></div>
                    <div
                        class="arrow-right"
                        @click="slideRight()"
                    ></div>

                </div>
            </div>
        </div>
    </div>
</template>
<style lang="scss">
@import "@scss/bootstrap";

.testimonials-section {
    .section {
        .paragrah {
            max-height: 300px;
        }
    }
}

.splide-project {

    display: flex;
    width: 100%;

    @include max-screen(990px) {
        flex-direction: column;
        position: relative;

    }

    .width-splide {
        width: 90%;

        @include max-screen(990px) {
            width: 100%;
        }

        .project-container {
            display: flex;

            @include max-screen(990px) {
                flex-direction: column;
            }

            .Project-image {
                width: 50%;

                @include max-screen(990px) {
                    width: 100%;
                }

                .img-fluid {
                    border-radius: 20px;
                }

                @include xs {
                    width: 100%;
                }

                .video {
                    border-radius: 29px;
                    overflow: hidden;
                    height: 400px;
                }
            }

            .details {

                width: 50%;
                margin: auto 40px;

                @include max-screen(1200px) {
                    margin-top: 10px;
                }

                @include max-screen(990px) {
                    width: 100%;
                    margin: auto;
                }

                .project-title {
                    font-weight: 700;

                    @include font-size(1.875);

                    @include max-screen(1200px) {

                        @include font-size(1.6875);
                    }

                    @include xs {

                        @include font-size(1.5);
                    }
                }

                .project-details {
                    margin-top: 10px;
                    font-weight: 400;
                    @include font-size(1.0625);
                    margin-bottom: 20px;

                    @include max-screen(1200px) {

                        @include font-size(0.9375);


                    }

                    @include xs {

                        @include font-size(0.8125);
                    }
                }

                .meduim-button {
                    font-size: .8rem;
                    width: 36%;

                    @include xs {
                        width: 100% !important;
                    }
                }
            }

            @include xs {

                flex-direction: column;
            }
        }

        @include xs {
            width: 100%;
        }

        @include xs {}
    }

    .container-arrow {
        width: 20%;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        margin-top: 10px;

        @include max-screen(990px) {
            display: none;
        }

        .arrow {
            display: flex;
            flex-direction: column;

            .pagination {
                display: flex;
                flex-direction: column;
                justify-content: center;
                margin: auto;

                .arrow-left {
                    background: url("#{$imagesPath}/slider-left.svg") no-repeat left center;
                    width: 40px;
                    margin-bottom: 15px;
                    height: 40px;
                    background-size: cover;

                }

                .arrow-right {
                    background: url("#{$imagesPath}/slider-right.svg") no-repeat left center;
                    width: 40px;
                    margin-bottom: 15px;
                    height: 40px;
                    background-size: cover;

                }
            }
        }


    }


}
</style>
