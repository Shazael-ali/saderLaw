<script setup lang="ts" >
import Carousel from "@/modules/bootstrap/components/Carousel.vue";


type Props = {
    content: any
};
const { content } = defineProps<Props>();

</script>
<template>
    <Carousel
        :list="content.attrs.homebanner"
        wrap
        keyborad
        touch
        ride="carousel"
        pause="hover"
        indicators
    >
        <template #slide="{ item }">
            <img
                :src="item.image.url"
                class="d-block w-100"
                :alt="item.image"
            />
        </template>
        <template #caption="{ item }">
            <div class="banner-title">
                <mark>
                    {{ item.bannertitle }}
                </mark>
            </div>
            <div class="banner-excerpt">
                <mark>{{ item.bannerexcerpt }}</mark>
            </div>
        </template>

    </Carousel>
</template>
