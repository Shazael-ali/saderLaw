<script
    setup
    lang="ts"
>
import { ref, onMounted } from 'vue';
import { Splide, SplideSlide } from '@splidejs/vue-splide';
import '@splidejs/vue-splide/css';
import '@splidejs/vue-splide/css/core';

interface Props {
    content: {
        attrs: {
            first_image: { url: string };
        };
    }[];
}

const props = defineProps<Props>();

const thumbOptions = {
    fixedWidth: 100,
    fixedHeight: 64,
    isNavigation: true,
    gap: 10,
    focus: 'center',
    pagination: false,
    cover: true,
    breakpoints: {
        600: {
            fixedWidth: 66,
            fixedHeight: 40,
        },
    },
};

const thumbSplide = ref<any>(null);

onMounted(() => {
    if (thumbSplide.value) {
        // Additional configuration or synchronization if needed
    }
});
</script>


<template>
    <div>
        <Splide
            data-splide="thumbOptions"
            ref="thumbSplide"
        >
            <SplideSlide>

                <div>shaaza</div>
            </SplideSlide>
        </Splide>
    </div>
</template>



<style lang="scss">
.thumbnail {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
</style>
