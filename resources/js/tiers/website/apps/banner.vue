<script
    setup
    lang="ts"
>



type Props = {
    content: any[];
};
const { content } = defineProps<Props>();




</script>
<style language="scss"></style>
<template>
    <div>shaza</div>


    <Carousel
        :list="content"
        indicators
        controls
        fade
        touch
    >



        <template #slide="{ item }">
            <img :src="item.attrs.home_banner_1.url">
        </template>
    </Carousel>
</template>
