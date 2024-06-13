<template>
    <div
        ref="mapElement"
        style="height: 500px; width: 100%;"
    ></div>
</template>

<script
    setup
    lang="ts"
>
import { Loader } from '@googlemaps/js-api-loader';
import { onMounted, ref, shallowRef } from 'vue';
import { createIds } from '../../../lib/helper/strings';

type Position = { lat: number, lng: number }

type Props = {
    positions: Position[],
}
const { positions } = defineProps<Props>();

const mapElement = ref<HTMLDivElement | null>(null);
const zoom = ref(12);

let map: any = null;
let marker: any = null;

const loader = new Loader({
    apiKey: 'AIzaSyDjlyrBrUG5-MztXRK0WwL44HGBcBH4QA8',
    version: 'weekly',
});

onMounted(() => {
    const position = positions[0];
    const mapId = createIds('google-map');

    loader.importLibrary('maps').then(async ({ Map }) => {
        const { AdvancedMarkerElement } = await loader.importLibrary('marker');
        map = new Map(mapElement.value as HTMLElement, {
            center: position,
            zoom: zoom.value,
            mapId,
        });

        positions.forEach((position) => {
            marker = new AdvancedMarkerElement({
                map,
                position,
                title: 'Address',
                gmpDraggable: true,
            });
        })

    });
});
</script>
