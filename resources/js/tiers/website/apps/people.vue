<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { Splide, SplideSlide } from "@splidejs/vue-splide"
import "@splidejs/vue-splide/css"
import "@splidejs/vue-splide/css/core"

type Props = {
    content: any
    url: any

}
import AOS from "aos";

onMounted(() => {
    AOS.init();
})

const { content, url } = defineProps<Props>()

console.log('Content:', content);

const splide = ref();

const filteredContent = computed(() => {
    return content.filter(item => item.attrs.check === '1');
});

console.log('Filtered Content:', filteredContent.value);
const slideLeft = () => {
    splide.value.go('-1');
};
const slideRight = () => {
    splide.value.go('+1');

};
</script>


<template>
    <div class="splide-conatiner">
        <Splide
            ref="splide"
            data-splide='{"type":"loop","perPage":4

  , "arrows": false ,
        "pauseOnHover": false,  "disableOnInteraction": false ,"pagination": false,"gap":8}'
            class="width-splide"
            data-aos="fade-right"
            data-aos-duration="3000"
        >



            <SplideSlide
                v-for="item in filteredContent"
                :key="item.id"
                class="imageSlide"
            >


                <a :href="item.url">
                    <img
                        :src="item.attrs.profile_image.url"
                        alt=""
                        class="people"
                    >

                    <div class="mt-2 fw-bold">{{ item.local.title }}</div>
                    <div class="jobposition">{{ item.local.attrs.jobposition }}</div>
                </a>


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




            <div class="container-buttons custom_button">


                <a
                    class="small-button "
                    :href="url"
                >SEE ALL</a>
            </div>

        </div>





    </div>


</template>
<style lang="scss">
@import "@scss/bootstrap";





.splide-conatiner {
    display: flex;

    @include max-screen(750px) {
        flex-direction: column;
    }

    .width-splide {
        width: 85%;

        @include xs {
            width: 100%;
        }

        .imageSlide {

            padding: 10px 5px;

            @include max-screen(750px) {
                width: 80% !important;
            }

            @include max-screen(900px) {
                width: 50% !important;
            }

            .people {

                transition: transform .3s ease-in-out, filter .3s ease-in-out;
                filter: brightness(70%);
                min-height: 355px;
                height: 355px;

            }

            .people:hover {


                filter: brightness(100%);

            }
        }



        a {
            text-decoration: none !important;
            transition: 1s;



            .jobposition {

                font-size: 12px;
                font-weight: 300 !important;
            }
        }


    }

    .container-arrow {
        width: 20%;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        margin-top: 10px;

        .arrow {
            display: flex;
            flex-direction: column;

            @include max-screen(750px) {
                display: none;
            }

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

        .custom_button {
            padding: 10px;
            margin: 0 auto;


            @include max-screen(750px) {
                padding: 0px;
                margin: 10px;
                width: 100%;
            }

        }


        @include max-screen(750px) {
            width: 50%;
            margin-top: 0;

        }
    }

}
</style>
