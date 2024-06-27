<script
    setup
    lang="ts"
>
import { onMounted, ref } from 'vue';
import { api } from '../../../lib/api';

import AOS from "aos";

onMounted(() => {
    AOS.init();
})

const news = ref<any[]>([]);
console.log('test')
onMounted(() => {
    api().get('/lastNews?expand=local').then((res: any) => {

        news.value = res.data;
        console.log('data', res)
    });
});
</script>
<template>
    <div class="row">
        <div
            class="col-md-12"
            v-if="news"
        >
            <div
                class="titleborder-black"
                data-aos="fade-right"
                data-aos-duration="2000"
            >
                LATEST NEWS & INSIGHTS
            </div>
        </div>
    </div>
    <div class="news-container my-5">

        <div
            v-for="(item, title, index) in news"
            :key="index"
            class="my-2"
            data-aos="fade-right"
            data-aos-duration="2000"
        >
            <a :href="item.url">
                <div class="news-background insight">
                    <div
                        class="hidden"
                        v-if="item.attrs.isvideo == '1'"
                        style="border-radius: 15px;
		                 overflow: hidden;"
                    >
                        <iframe
                            :src="'https://www.youtube.com/embed/' + item.attrs.video"
                            title="YouTube video"
                            allowfullscreen
                            style="width: 100%; height:  100%;"
                        ></iframe>
                    </div>
                    <img
                        class="hidden"
                        v-else
                        :src="item.attrs.image.url"
                        alt="News Image"
                        style="border-radius: 10px;"
                    >
                    <div class="details-news">
                        <div>
                            <div
                                class="title"
                                v-if="item.attrs.type == '1'"
                            > Insights</div>
                            <div
                                class="title"
                                v-else
                            > News</div>

                            <div class="description"> {{ item.local.excerpt.substring(0, 200) }}</div>

                        </div>
                        <div class="date"> {{ item.attrs.date }}</div>
                    </div>
                </div>
            </a>

        </div>
    </div>
</template>
<style lang="scss">
@import "@scss/bootstrap";

.news-container {
    display: flex;

    a {
        text-decoration: none;
    }

    @include max-screen(1000px) {
        flex-direction: column;
    }

    >div {
        width: 50%;

        @include max-screen(1000px) {
            width: 100%;
        }

        .news-background {
            height: 261px;
            background-color: $light-gray;
            border-radius: 15px;
            margin: 10px;
            display: flex;
            margin-right: 10px;
            box-shadow: 5px 5px $shadow;
            display: flex;

            @include max-screen(1450px) {
                height: 260px;

            }

            .hidden {
                @include max-screen(1450px) {
                    display: none;
                }
            }

            .details-news {
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                padding: 2rem;
                width: 50%;

                @include max-screen(1450px) {
                    width: 100%;
                }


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
                    width: 18%;
                    background-color: $primary;
                    height: 1px;
                    margin: 2px 0;

                    @include max-screen(948px) {
                        width: 9%;
                    }
                }

                .description {
                    margin: 5px 0;
                    text-align: justify;
                    color: $black;
                }

                .date {
                    margin-top: 5px;
                    color: $primary;

                }
            }

            @include max-screen(948px) {
                .image-width {
                    width: 0%;
                }

                .details-news {}
            }


        }

        .insight {
            transition: all 0.2s ease-in-out;
            cursor: pointer;
        }

        .insight:hover {
            transform: scale(1.02);
        }
    }
}
</style>
