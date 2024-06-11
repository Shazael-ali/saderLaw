<script
    setup
    lang="ts"
>
import { onMounted, ref } from 'vue';
import { api } from '../../../lib/api';

const active = ref<string>();


const publications = ref<any[]>([]);

const toggle = (title: string) => {
    //title is the title of category
    //  @click="toggle(`${title}`)"
    active.value = title;

};
const onMouseOver = (title: string) => {
    //  @mouseover="onMouseOver(`${title}`)"
    active.value = title;
}
const lastpublications = ref<any[]>([]);
onMounted(() => {
    api().get('/publications').then((res: any) => {
        publications.value = res.data;
        console.log(publications.value)
    });
    api().get('/latestpublications').then((res: any) => {
        lastpublications.value = res.data;
        console.log(lastpublications.value);
    });
});
</script>

<template>
    <div class="container my-5">
        <div
            v-for="(chunk, title, index) in publications"
            :key="index"
        >

            <div
                class="outer-publication"
                @click="toggle(`${title}`)"
            >
                {{ title }}
            </div>


            <div
                class="publications-title"
                v-if="active === `${title}`"
            >

                <div
                    v-for="(array, index) in chunk"
                    :key="index"
                >
                    <div class="py-2 mx-5">
                        <a :href="array.url">{{ array.attrs.publications_title }}</a>
                    </div>

                </div>

            </div>


        </div>
    </div>
</template>
<style lang="scss"></style>
