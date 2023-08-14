<script setup lang="ts">
import Carousel from '@/modules/bootstrap/components/Carousel.vue';

const list = [
    {
        id: 1,
        name: "Image 1",
        image: "https://wallpapers.com/images/thumbnail/anime-couple-hug-zelda-5vh37cags3d3gn7t.webp"
    },
    {
        id: 2,
        name: "Image 2",
        image: "https://wallpapers.com/images/hd/dark-link-wallpaper-r75tlnepjpfwston.webp"
    },
    {
        id: 3,
        name: "Image 3",
        image: "https://wallpapers.com/images/featured-full/link-16mi3e7v5hxno9c4.jpg"
    },
]

</script>
<template>
    <div>
        <Carousel :list="list" wrap>
            <template #slide="{item}">
                <img :src="item.image" class="d-block w-100" :alt="item.name">
            </template>
        </Carousel>
    </div>
</template>
