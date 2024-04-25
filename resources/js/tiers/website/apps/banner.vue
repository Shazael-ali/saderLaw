<script
    setup
    lang="ts"
>
import Carousel from '@/modules/bootstrap/components/Carousel.vue';




type Props = {
    content: any[];
};
const { content } = defineProps<Props>();


// console.log(content.attrs);

</script>
<style lang="scss">
@import "@scss/config";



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

.carousel-item img {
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
}

.news-sections {
    // top: 60%;
    // position: absolute;
    // color: $primary;

    .background-news {
        background-color: #f5f5f5;

    }
}
</style>
<template>

    <Carousel
        :list="content"
        :interval="3000"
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
            <img :src="item.attrs.first_image.url">
            <div style="">
                <div class="banner-section">
                    <div class="banner-title">{{ item.attrs.string }}</div>
                    <div class="banner-sub-title">{{ item.attrs.text }}</div>
                    <div class="banner-sub-title">{{ item.attrs.sub_text }}</div>



                </div>

            </div>
            <div class="container d-flex justify-content-center">
                <div class="news-sections">
                    <div class="background-news">image 1</div>
                    <div class="background-news">image 2</div>
                </div>
            </div>


        </template>
    </Carousel>




</template>
