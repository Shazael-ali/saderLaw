<script
    setup
    lang="ts"
>
import Carousel from '@/modules/bootstrap/components/Carousel.vue';
// import { Splide, SplideSlide } from '@splidejs/vue-splide';



type Props = {
    content: any;
    news: any;
    insight: any;
};
const { content, news, insight } = defineProps<Props>();


console.log(content.attrs);
console.log(news.attrs);
console.log(insight.attrs);

</script>
<!-- <style lang="scss">
@import "@scss/config";
@import "@scss/mixins/responsive";




.carousel-dark .carousel-indicators [data-bs-target] {
    background-color: $primary;
}

.carousel-indicators [data-bs-target] {
    width: 10px;
    height: 10px;
    border-radius: 50%;
}

.carousel-indicators {

    bottom: 51%;

}

.carousel-item .image-banner {
    width: 100%;
    object-fit: cover;
    height: 900px;
}

.banner-section {
    position: absolute;
    top: 36%;
    left: 50%;
    display: flex;
    text-align: center;
    transform: translate(-50%, -50%);
    flex-direction: column;
    align-items: center;
}

.banner-title {
    color: $primary;
    font-weight: 700;
}

.banner-title,
.banner-sub-title {
    background-color: #fbfbfbd0;
    padding: 0 10px;
    border-radius: 10px;
    font-size: 28px;
    margin-bottom: 5px;
}

@media (max-width: 768px) {
    .banner-section {
        top: 21%;
    }

    .carousel-indicators {

        top: 30%;
        bottom: 0;

    }

    .banner-title,
    .banner-sub-title {

        font-size: 19px;

    }

    .bottom {
        .news-section {
            flex-direction: column;
        }

        .news-background {
            .image-width {
                width: 50%;
            }

            .details-news {
                padding: 22px !important;

            }
        }
    }
}

.bottom {
    display: flex;
    justify-content: center;

    //inside bottom in scss
    .news-section {
        position: absolute;
        bottom: 5%;
        display: flex;

    }

    .news-background {
        max-width: 500px;
        background-color: #f5f5f5;
        border-radius: 15px;
        margin: 10px;
        display: flex;
        margin-right: 10px;
        box-shadow: 5px 5px #88888830;

        .details-news {

            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 2rem;

            .title {
                font-weight: 700;
                color: $primary;

            }

            .title:before {
                content: "";
                display: block;
                width: 21%;
                background-color: $primary;
                height: 1px;
            }

            .description {
                font-weight: 600;
                margin-top: 5px;
            }

            .date {
                color: $primary;
            }
        }
    }


}
</style> -->
<template>

    <Carousel
        :list="content"
        :interval="3000"
        pause="hover"
        no-animation
        indicators
        :controls="false"
        :fade="false"
        :touch="false"
        wrap
        Emit
    >
        <template #slide="
            {
                item
            }">
            <img
                :src="item.attrs.first_image.url"
                class="image-banner"
            >
            <div style="">
                <div class="banner-section">
                    <div class="banner-title">{{ item.attrs.string }}</div>
                    <div class="banner-sub-title">{{ item.attrs.text }}</div>
                    <div class="banner-sub-title">{{ item.attrs.sub_text }}</div>



                </div>

            </div>

            <div class="container bottom">
                <div class="news-section">
                    <div class="news-background">

                        <img
                            :src="insight.attrs.image.url"
                            class="image-width"
                            alt="Responsive image"
                        >

                        <div class="details-news">
                            <div>
                                <div class="title">{{ insight.attrs.title }}</div>
                                <div class="description">{{ insight.attrs.text }}</div>

                            </div>
                            <div class="date">{{ insight.attrs.date }}</div>

                        </div>
                    </div>
                    <div class="news-background">

                        <img
                            :src="news.attrs.image.url"
                            class="image-width"
                            alt="Responsive image"
                        >

                        <div class="details-news">
                            <div>
                                <div class="title">{{ news.attrs.title }}</div>
                                <div class="description">{{ news.attrs.text }}</div>
                            </div>
                            <div class="date">{{ news.attrs.date }}</div>

                        </div>
                    </div>
                </div>
            </div>

        </template>
    </Carousel>




</template>
