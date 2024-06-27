<script
    setup
    lang="ts"
>
import { onMounted, ref } from 'vue';
import { api } from '../../../lib/api';

const active = ref<string>();
const articles = ref<any[]>([]);

const toggle = (title: string) => {
    //title is the title of category
    //  @click="toggle(`${title}`)"
    active.value = title;

};
const onMouseOver = (title: string) => {
    //  @mouseover="onMouseOver(`${title}`)"
    active.value = title;
}

onMounted(() => {
    api().get('/articles?expand=local').then((res: any) => {
        articles.value = res.data;
        console.log(articles.value)
    });

});
</script>

<template>
    <div class="container">
        <div class="row  mt-4 mb-5">
            <div
                class="col-md-3 article-with"
                v-for="(item, title, index) in articles  "
                :key="index"
            >

                <div class="card">
                    <div
                        class="image-container"
                        style="position: relative;"
                    >
                        <div
                            class="video-news"
                            v-if="item.attrs.isvideo == '1'"
                        >
                            <iframe
                                :src="'https://www.youtube.com/embed/' + item.attrs.video"
                                title="YouTube video"
                                allowfullscreen
                                style="width: 100%; height: 100%;"
                            ></iframe>

                        </div>
                        <div v-else>

                            <img
                                :src="item.attrs.article_Image.url"
                                class="news-image"
                                alt=" article image"
                            >
                        </div>
                        <a
                            class="container-pdf"
                            :href="item.attrs.articles_pdf.url"
                            target="_blank"
                        >
                            <div class="pdf"></div>


                        </a>
                    </div>
                    <div class="card-body">
                        <div class="card-date mb-4">
                            {{ item.attrs.date }}
                        </div>

                        <p class="card-text">{{ item.local.excerpt.substring(0, 300) + '...' }}</p>
                        <a
                            :href="item.url"
                            class="btn btn-primary mt-5"
                        >READ MORE</a>

                    </div>
                </div>
            </div>
        </div>
    </div>

</template>
<style lang="scss">
@import "@scss/bootstrap";


.card {
    width: 100%;
    border: 0;

    .image-container {
        height: 330px;
    }

    .card-body {
        padding: 20px 3px;

        .card-date {
            background-color: #2A2A2A;
            width: fit-content;
            color: $white;
            padding: 4px 5px;
            font-weight: 300;
        }

        .card-text {
            height: 150px;
            text-align: justify;
        }
    }
}

.news-image {
    height: 330px;
    width: 100%;
    border-radius: 23px;
}

.video-news {
    height: 330px;
    overflow: hidden;
    border-radius: 29px;
}
</style>
