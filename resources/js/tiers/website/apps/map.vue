<template>
    <div
        ref="mapWrapper"
        class="map-container"
    ></div>
</template>

<script
    setup
    lang="ts"
>
import { Loader } from '@googlemaps/js-api-loader';
import { onMounted, ref, shallowRef } from 'vue';
import { createIds } from '@/lib/helper/strings';
import { metadata } from '../../../lib/metadata';

const { positions } = defineProps<Props>();

type Position = { lat: number, lng: number }

type Props = {
    positions: Position[],
}

const apiKey = metadata()?.googleMapApiKey as string;

const mapWrapper = ref<any>();
const zoom = 7;

let map: any = null;
let marker: any = null;

const loader = new Loader({
    apiKey: apiKey,
    //'AIzaSyDjlyrBrUG5-MztXRK0WwL44HGBcBH4QA8',
    version: 'weekly',
});

const mountMap = async () => {
    const id = createIds("google-map-input");
    // biome-ignore lint/suspicious/noShadowRestrictedNames: <explanation>
    const { Map } = await loader.importLibrary("maps");
    const { AdvancedMarkerElement } = await loader.importLibrary('marker');
    map = new Map(mapWrapper.value as HTMLElement, {
        center: positions[0],
        zoom,
        mapId: id,
    });

    positions.forEach((position) => {
        marker = new AdvancedMarkerElement({
            map,
            position,
            title: 'Address',
            gmpDraggable: true,
        });
    })
}

onMounted(() => {
    mountMap();
});
</script>
<style lang="scss">
@import "@scss/bootstrap";

.map-container {
    height: 500px;
    width: 100%;
    border-radius: 16px;
    position: relative;
    overflow: hidden;

    @include max-screen(1200) {
        height: 400px;

    }
}
</style>
