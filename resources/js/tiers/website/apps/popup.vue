<script
    setup
    lang="ts"
>
import { onMounted, ref } from 'vue';
const invisible = ref<Boolean>(false)

type Props = {
    content: any;
};
const { content } = defineProps<Props>();

const toggle = () => {
    invisible.value = !(invisible.value);
}

</script>
<style language="scss">
.popup {
    transition: all 0.5s ease-in;
}
</style>
<template>

    <a
        @click="toggle()"
        href="#"
    >our pratice Area</a>

    <template v-if="invisible">


        <div class="popup">


            <div class="col-md-12">
                <div class="container">
                    <div class="row">
                        <div class="col-8">
                            <div class="title-area">
                                {{ content.attrs.Title }}

                            </div>

                        </div>
                    </div>
                    <div class="row">

                        <div
                            class="col-md-4"
                            v-for="item in content.attrs['practice-Area'] "
                        >
                            <a href="#">
                                <div class="pratice-section">
                                    <div style="width:66%">

                                        <div class=" title">{{ item.text }}</div>
                                        <div class=" sub-title">{{ item.description }}</div>

                                    </div>
                                    <div class="arrow"></div>

                                </div>
                            </a>




                        </div>








                    </div>

                </div>

            </div>

        </div>
    </template>



</template>
