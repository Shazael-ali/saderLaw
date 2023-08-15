<script setup lang="ts">
import Carousel from "@/modules/bootstrap/components/Carousel.vue";

const list = [
  {
    id: 1,
    name: "Image 1",
    image: "https://wallpaperset.com/w/full/0/8/d/107288.jpg",
  },
  {
    id: 2,
    name: "Image 2",
    image: "https://wallpaperset.com/w/full/f/8/8/107294.jpg",
  },
  {
    id: 3,
    name: "Image 3",
    image: "https://wallpaperset.com/w/full/8/4/f/107315.jpg",
  },
];
</script>
<template>
  <div>
    <div class="row">
      <div class="col-md-6">
        <Carousel :list="list" wrap keyborad touch ride="carousel" pause="hover" controls indicators>
          <template #slide="{ item }">
            <img :src="item.image" class="d-block w-100" :alt="item.name" />
          </template>
          <template #caption="{ item }">
            <div class="display-3">{{ item.name }}</div>
          </template>
        </Carousel>
      </div>
    </div>
  </div>
</template>
