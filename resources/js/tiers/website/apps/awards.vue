<script
    setup
    lang="ts"
>
import { ref, onMounted } from 'vue';
import { Splide, SplideSlide, Options } from '@splidejs/vue-splide';

type Props = {
    content: any
    url: any

}
const { content, url } = defineProps<Props>();

console.log('Content:', content);



const mainOptions: Options = {
    type: 'fade',
    heightRatio: 0.5,
    pagination: false,
    arrows: false,
};

const thumbnailOptions: Options = {
    arrows: false,
    fixedWidth: 100,
    fixedHeight: 64,
    isNavigation: true,
    gap: 10,
    focus: 'center',
    pagination: false,
    cover: true,
    breakpoints: {
        600: {
            fixedWidth: 66,
            fixedHeight: 40,
        },
    },
};

const mainSplide = ref<any>(null);
const thumbnailSplide = ref<any>(null);

const syncSlides = () => {
    if (mainSplide.value && thumbnailSplide.value) {
        mainSplide.value.sync(thumbnailSplide.value.splide);
    }
};

const slideLeft = () => {
    mainSplide.value.go('-1');
    thumbnailSplide.value.go('-1');

};
const slideRight = () => {
    mainSplide.value.go('+1');
    thumbnailSplide.value.go('+1');

};
onMounted(() => {
    syncSlides();
});
</script>
<template>
    <div>
        <div class="main-container">
            <Splide
                :options="mainOptions"
                ref="mainSplide"
            >
                <SplideSlide
                    v-for="(slide, index) in content"
                    :key="index"
                    class=""
                >
                    <div class="center-image">
                        <img
                            :src="slide.attrs.main_image.url"
                            :alt="slide.alt"
                            class="award-image"
                        />
                        <div class="award-title">{{ slide.local.title }}</div>
                        <div class="text-center details">{{ slide.local.excerpt }}</div>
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


        <Splide
            :options="thumbnailOptions"
            ref="thumbnailSplide"
            @mounted="syncSlides"
        >
            <SplideSlide
                v-for="(slide, index) in content"
                :key="index"
            >
                <div class="awards-item">
                    <img
                        :src="slide.attrs.thumbnail_image.url"
                        :alt="slide.alt"
                    />
                </div>
            </SplideSlide>
        </Splide>
    </div>
</template>
<style lang="scss">
@import "@scss/bootstrap";

.main-container {
    display: flex;
    justify-content: center;
    min-height: 376px;

    .splide__list {
        .splide__slide {


            height: 100% !important;

        }
    }


    .container-arrow {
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


.splide__slide {
    .awards-item {

        box-shadow: 0 4px 8px #0000001a;
        background-color: #f0f0f0;
    }



    .center-image {
        display: flex;
        justify-content: center;
        flex-direction: column;
        align-items: center;

        .award-image {
            max-width: 50%;
            height: auto;
        }

        .award-title {
            font-size: 22px;
            font-weight: 600;


        }

        .details {
            width: 50%;

            @include max-screen(750px) {
                width: 100%
            }
        }
    }







}

.splide__track--nav>.splide__list>.splide__slide.is-active {
    border-bottom: 3px solid #8b2233 !important;
    border-top: 3px solid transparent !important;
    border-left: 3px solid transparent !important;
    border-right: 3px solid transparent !important;
}

.splide__track--nav>.splide__list>.splide__slide {

    margin-right: 10px !important;
    width: 150px !important;
    height: 108px !important;
}
</style>
