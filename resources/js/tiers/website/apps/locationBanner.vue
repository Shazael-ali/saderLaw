<script
    setup
    lang="ts"
>
import { computed, onMounted } from "vue"
import { Splide, SplideSlide } from "@splidejs/vue-splide"
import "@splidejs/vue-splide/css"
import "@splidejs/vue-splide/css/core"

type Props = {
    content: any[]

}

const { content } = defineProps<Props>()
console.log(content);
const filteredContent = computed(() => {
    return content.filter(item => item.attrs.check === '' || item.attrs.check === '0');
});
console.log(filteredContent);
import AOS from "aos";

onMounted(() => {
    AOS.init();
})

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
    bottom: 9%;
    z-index: 20; // @include max-screen(975px) {
    //     top: 60%;
    // }

    // @include xs {

    //     top: 45%;

    // }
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

//text image
.banner-section {
    position: absolute;
    top: 50%;
    left: 50%;
    display: flex;
    text-align: center;
    transform: translate(-50%, -50%);
    flex-direction: column;
    align-items: center;


    @include max-screen(740px) {
        width: 90%;
    }



    .splide-location {
        padding: 0 10px;
        border-radius: 10px;
        font-size: 100px;
        margin-bottom: 5px;
        font-weight: 900;
        color: white;

        @include max-screen(975px) {

            // background-color: transparent;
            font-size: 60px;
        }

        @include xs {

            font-size: 58px;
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
    color: #8b2233;
    font-weight: 600;
}
</style>

<template>

    <Splide data-splide='{"type":"loop","perPage":1
        ,"autoplay":true
        ,"interval":
        7000  , "arrows": false ,
        "pauseOnHover": false,  "disableOnInteraction": false}'>
        <SplideSlide v-for="item in filteredContent">

            <img
                :src="item.attrs.first_image.url"
                alt="coursel image"
                class="home-banner"
            />

            <div class="container">
                <div class="banner-section">
                    <div class="splide-location">{{ item.local.attrs.locations }}</div>

                </div>
            </div>



        </SplideSlide>
    </Splide>

</template>
