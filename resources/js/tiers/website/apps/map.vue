<script setup>
import { GoogleMap, Polyline } from 'vue3-google-map'

const center = { lat: 0, lng: -180 }
const flightPlanCoordinates = [
    { lat: 37.772, lng: -122.214 },
    { lat: 21.291, lng: -157.821 },
    { lat: -18.142, lng: 178.431 },
    { lat: -27.467, lng: 153.027 },
]
const flightPath = {
    path: flightPlanCoordinates,
    geodesic: true,
    strokeColor: '#FF0000',
    strokeOpacity: 1.0,
    strokeWeight: 2,
}
</script>

<template>
    <GoogleMap
        api-key="AIzaSyDjlyrBrUG5-MztXRK0WwL44HGBcBH4QA8"
        style="width: 100%; height: 500px"
        :center="center"
        :zoom="3"
    >
        <Polyline :options="flightPath" />
    </GoogleMap>
</template>
<!-- https://www.npmjs.com/package/vue3-google-map -->
