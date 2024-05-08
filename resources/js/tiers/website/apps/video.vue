<script
    setup
    lang="ts"
>
import VideoPlayer from '@videojs-player/vue';
import 'video.js/dist/video-js.css';



</script>
<style lang="scss">
@import "@scss/bootstrap";
</style>

<template>

    <Video-player
        src="../images/video.mp4"
        poster=""
        controls
        :loop="true"
        :volume="0.6"
    />


</template>
