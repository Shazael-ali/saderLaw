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

onMounted(() => {
    const loader = new Loader({
        apiKey: "AIzaSyDjlyrBrUG5-MztXRK0WwL44HGBcBH4QA8", // Replace with your Google Maps API key
        version: "weekly",
        libraries: ["places"], // Add other libraries if needed
        language: "fr", // Set the desired language
    });

    loader.load().then(() => {
        if (mapElement.value) {
            const map = new google.maps.Map(mapElement.value, {
                center: { lat: 37.7749, lng: -122.4194 },
                zoom: 8,
            });
        } else {
            console.error("Failed to load Google Maps: map element not found");
        }
    }).catch(e => {
        console.error("Failed to load Google Maps: ", e);
    });
});
</script>
