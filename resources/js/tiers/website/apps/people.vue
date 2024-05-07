<script
    setup
    lang="ts"
>
import { computed, ref } from 'vue';
import { Splide, SplideSlide } from "@splidejs/vue-splide"
import "@splidejs/vue-splide/css"
import "@splidejs/vue-splide/css/core"

type Props = {
    content: any
    news: any
    insight: any
}

const { content } = defineProps<Props>()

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
        "pauseOnHover": false,  "disableOnInteraction": false ,"pagination": false,"gap":10}'
            class="width-splide"
        >



            <SplideSlide
                v-for="item  in filteredContent"
                :key="item.id"
                class="imageSlide"
            >


                <a :href="item.url">
                    <img
                        :src="item.attrs.profile_image.url"
                        alt=""
                        class="people"
                    >

                    <div class="mt-2 fw-bold">{{ item.attrs.name }}</div>
                    <div class="jobposition">{{ item.attrs.jobposition }}</div>
                </a>

            </SplideSlide>



        </Splide>


        <div style="margin: auto;">
            <div>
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
            <div>
                <a href="#">SEE ALL</a>
            </div>
        </div>



    </div>


</template>
<style lang="scss">
@import "@scss/bootstrap";





.splide-conatiner {
    display: flex;

    .width-splide {
        width: 90%;

        .imageSlide {
            @include xs {
                width: 100% !important;
            }
        }

        a {
            text-decoration: none;

            .jobposition {
                font-size: 14px;
                font-weight: 300 !important;
            }
        }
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
</style>
