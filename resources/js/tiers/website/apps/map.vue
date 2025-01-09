<script setup lang="ts">
import { Loader } from '@googlemaps/js-api-loader';
import { onMounted, ref } from 'vue';
import { createIds } from '@/lib/helper/strings';
import { metadata } from '../../../lib/metadata';

const { positions } = defineProps<Props>();

console.log(positions);

type Props = {
    positions: any,
}

const apiKey = metadata()?.googleMapApiKey as string;
const mapWrapper = ref<any>();
const zoom = 7;

let map: any = null;
let markers: any[] = [];
let infoWindows: any[] = [];

const loader = new Loader({
    apiKey: apiKey,
    version: 'weekly',
});


const mountMap = async () => {
    const id = createIds("google-map-input");

    const { Map } = await loader.importLibrary("maps");
    const { AdvancedMarkerElement } = await loader.importLibrary('marker');
    const { InfoWindow } = await loader.importLibrary('maps');

    const bounds = new google.maps.LatLngBounds();

    map = new Map(mapWrapper.value as HTMLElement, {
        zoom,
        mapId: id,
    });

    positions.forEach((location) => {
        if (location.attrs.latitude && location.attrs.longitude) {
            const position = {
                lat: parseFloat(location.attrs.latitude),
                lng: parseFloat(location.attrs.longitude)
            };

            // Extend the bounds to include the marker's position
            bounds.extend(position);

            // Create marker
            const marker = new AdvancedMarkerElement({
                map,
                position,
                title: location.local.title,
                gmpDraggable: false,
            });
            markers.push(marker);

            const headerContent = `
             <div style="padding: 0 15px;">
              <h6>${location.local.title}</h6>
            </div>
            `;
            const bodyContent = `
                <div style="padding: 15px;">
                    <p><strong>Office:</strong> ${location.local.attrs.office || 'Not found'}</p>
                    <p><strong>Address:</strong> ${location.local.attrs.address || 'Not found'}</p>
                    <p><strong>Phone:</strong> ${location.attrs.phone || 'Not found'}</p>
                    <p><strong>Email:</strong> ${location.attrs.email || 'Not found'}</p>
                    <p><a href="https://maps.google.com/?q=${location.attrs.latitude},${location.attrs.longitude}" target="_blank">View in google map</a></p>
                </div>
            `;

            // Create info window
            const infoWindow = new InfoWindow({

                content: headerContent + bodyContent,
                maxWidth: 300

            });
            infoWindows.push(infoWindow);


            // Add click event listener to marker
            marker.addListener('click', () => {
                infoWindow.setPosition({ lat: position.lat, lng: position.lng })

                // Close all other info windows
                infoWindows.forEach(iw => iw.close());
                // Open this info window
                infoWindow.open({
                    anchor: marker,
                    map,
                });
            });
        }
    });

    // Adjust the map's center and zoom to fit all markers
    if (!bounds.isEmpty()) {
        map.fitBounds(bounds);
    }

    // Close info windows when clicking on map
    map.addListener('click', () => {
        infoWindows.forEach(iw => iw.close());
    });
};


onMounted(() => {
    mountMap();
});
</script>
<template>
    <div
        ref="mapWrapper"
        class="map-container"
    ></div>
</template>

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

.info-window {
    padding: 12px;
    max-width: 300px;

    h3 {
        margin: 0 0 8px 0;
        font-size: 16px;
        font-weight: bold;
    }

    p {
        margin: 4px 0;
        font-size: 14px;
    }
}
</style>
