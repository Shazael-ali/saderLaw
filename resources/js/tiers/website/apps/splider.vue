<script
    setup
    lang="ts"
>
import { Splide, SplideSlide } from "@splidejs/vue-splide"
import "@splidejs/vue-splide/css"
import "@splidejs/vue-splide/css/core"

type Props = {
    content: any[]
    news: any
    insight: any
}

const { content, news, insight } = defineProps<Props>()

</script>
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
            height: 950px;
            object-fit: cover;

        }

    }

    &.is-active {
        .home-banner {
            //animation: zoomin 10s linear;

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
    bottom: 50%;
    z-index: 0;

    @include max-screen(975px) {
        top: 60%;
    }

    @include xs {

        top: 45%;

    }
}

.splide__pagination__page {
    background: $info;
}

.splide__pagination__page.is-active {
    background: $primary;
}

//text image
.banner-section {
    position: absolute;
    top: 36%;
    left: 50%;
    display: flex;
    text-align: center;
    transform: translate(-50%, -50%);
    flex-direction: column;
    align-items: center;

    @include xs {
        top: 30%;
        width: 100%;
    }

    .banner-title {
        color: $primary;
        font-weight: 700;

        @include xs {

            font-size: 23px !important;
        }
    }

    .banner-title,
    .banner-sub-title {
        background-color: #fbfbfbd0;
        padding: 0 10px;
        border-radius: 10px;
        font-size: 28px;
        margin-bottom: 5px;

        @include max-screen(975px) {

            background-color: transparent;
            font-size: 25px;
        }

        @include xs {
            font-size: 19px;
        }
    }

}



// bottom
.bottom {
    position: relative;
    display: flex;
    justify-content: center;
    transition: all .2s ease-in-out;
    z-index: 10;

    @include xs {
        margin-bottom: 25px;
    }

    //inside bottom in scss
    .news-section {
        position: absolute;
        bottom: 25%;
        display: flex;



        a {
            text-decoration: none !important;
            color: $black;
        }


        @include xs {

            flex-direction: column;
        }

        @include max-screen(948px) {
            // flex-direction: column;
        }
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



            @include xs {
                padding: 22px !important;
            }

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

                @include max-screen(948px) {
                    width: 9%;
                }
            }

            .description {
                font-weight: 600;
                margin-top: 5px;
            }

            .date {
                color: $primary;
            }
        }

        @include max-screen(948px) {
            .image-width {
                width: 0%;
            }

            .details-news {
                // height: 200px;
            }
        }


    }



}

.insight {
    transition: all .2s ease-in-out;
    cursor: pointer;

}

.insight:hover {
    transform: scale(1.02);

}

.news {
    transition: all .2s ease-in-out;
    cursor: pointer;
}

.news:hover {
    transform: scale(1.02);
}

// Mobile version
@media only screen and (max-width: 725px) {}
</style>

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
            <div style="">
                <div class="banner-section">
                    <div class="banner-title">{{ item.attrs.string }}</div>
                    <div class="banner-sub-title">{{ item.attrs.text }}</div>
                    <div class="banner-sub-title">{{ item.attrs.sub_text }}</div>
                </div>
            </div>


        </SplideSlide>
    </Splide>
    <div class="bottom">
        <div class="news-section">

            <div class="news-background insight">
                <img
                    :src="insight.attrs.image.url"
                    class="image-width"
                    alt="Responsive image"
                />

                <div class="details-news">
                    <div>
                        <div class="title">{{ insight.attrs.title }}</div>
                        <div class="description">{{ insight.attrs.text }}</div>
                    </div>
                    <div class="date">{{ insight.attrs.date }}</div>
                </div>

            </div>

            <div class="news-background news">
                <img
                    :src="news.attrs.image.url"
                    class="image-width"
                    alt="Responsive image"
                />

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
