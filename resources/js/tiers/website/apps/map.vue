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
import { onMounted, ref } from 'vue';

const mapElement = ref<HTMLDivElement | null>(null);
const lat = ref(37.7749); // default latitude
const lng = ref(-122.4194); // default longitude
const zoom = ref(12); // default zoom level
const mapId = ref('your-map-id'); // default map ID

let map: any = null;
let marker: any = null;

const loader = new Loader({
    apiKey: {
        key: 'AIzaSyDjlyrBrUG5-MztXRK0WwL44HGBcBH4QA8',
    },
    version: 'weekly',
});

onMounted(() => {
    const position = { lat: lat.value, lng: lng.value };

    loader.importLibrary('maps').then(async ({ Map }) => {
        const { AdvancedMarkerElement } = await loader.importLibrary('marker');
        map = new Map(mapElement.value as HTMLElement, {
            center: position,
            zoom: zoom.value,
            mapId: mapId.value, // Use mapId.value here
        });

        marker = new AdvancedMarkerElement({
            map,
            position,
            title: 'Address',
            gmpDraggable: true,
        });
    });
});
</script>
