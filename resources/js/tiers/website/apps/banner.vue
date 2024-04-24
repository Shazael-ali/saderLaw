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
<style language="scss">
.carousel-dark .carousel-indicators [data-bs-target] {
    background-color: #8b2233;
}

.carousel-indicators [data-bs-target] {
    width: 15px;
    height: 15px;
    border-radius: 50%;
}

.carousel-item img {
    width: 100%;
}

.banner-title {
    position: absolute;
    top: 50%;
    left: 50%;
    text-align: center;
    transform: translate(-50%, -50%);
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
        emit
    >
        <template #slide="
            {
                item
            }">
            <img :src="item.attrs.first_image.url">
            <div class="banner-title">
                <div>{{ item.attrs.string }}</div>
                <div>{{ item.attrs.text }}</div>
            </div>


        </template>
    </Carousel>




</template>
