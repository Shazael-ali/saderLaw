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



const filteredContent = computed(() => {
    return content.filter(item => item.attrs.check === '1');
});

console.log('Filtered Content:', filteredContent.value);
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
            data-splide='{"type":"loop","perPage":1,"autoplay":true,"interval":
        7000, "arrows": false ,
        "pauseOnHover": false,  "disableOnInteraction": false ,"pagination": false,"gap":8}'
        >



            <SplideSlide
                v-for="item  in filteredContent"
                :key="item.id"
            >




                <div class="resoures-container">
                    <div>
                        <div v-if="item.attrs.article_Image.url">
                            <div class=resourses-content>

                                <div class="resources-text-section">




                                    <div class="title-section ">

                                        <p class="text-justify">
                                            {{ item.attrs.title }}
                                        </p>


                                    </div>
                                    <div class="pargraph-section mb-4">


                                        <p class="text-justify">{{ item.attrs.article_details.substring(0, 400) + "..." }}</p>


                                    </div>

                                    <a
                                        :href="item.url"
                                        class=""
                                    >CHECK ALL</a>


                                </div>
                                <div class="iframe-section">
                                    <img
                                        :src="item.attrs.article_Image.url"
                                        class="img-fluid mb-2 "
                                        alt="Responsive image"
                                        style="height: 300px;"
                                    >
                                </div>


                            </div>
                        </div>


                        <div
                            v-else-if="item.attrs.video"
                            class="video"
                        >


                            <div class=resourses-content>

                                <div class="resources-text-section">


                                    <div class="type-section">


                                        Featured Video


                                    </div>

                                    <div class="title-section">

                                        <p class="text-justify">
                                            {{ item.attrs.title }}
                                        </p>


                                    </div>
                                    <div class="pargraph-section mb-4">


                                        <p class="text-justify">{{ item.attrs.article_details.substring(0, 250) + "..." }}</p>


                                    </div>

                                    <a
                                        :href="item.url"
                                        class=""
                                    >CHECK ALL</a>


                                </div>
                                <div class="iframe-section video">
                                    <iframe
                                        :src="'https://www.youtube.com/embed/' + item.attrs.video"
                                        title="YouTube video"
                                        allowfullscreen
                                        style="width: 100%; height: 100%;"
                                    ></iframe>
                                </div>

                            </div>

                        </div>



                    </div>

                </div>







            </SplideSlide>



        </Splide>







    </div>


</template>
<style lang="scss">
@import "@scss/bootstrap";



.splide-project {

    display: flex;
    width: 100%;

    @include max-screen(990px) {
        flex-direction: column;
        position: relative;

    }



}
</style>
