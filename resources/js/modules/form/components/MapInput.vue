<script
    setup
    lang="ts"
>
import Icon from "@/components/Icon.vue";
import { createIds } from "@/lib/helper/strings";
import { metadata, translate } from "@/lib/metadata";
import Button from "@/modules/bootstrap/components/Button.vue";
import StringInput from "@/modules/form/components/StringInput.vue";
import { Loader } from "@googlemaps/js-api-loader";
import { mdiCrosshairsGps } from "@/lib/icons";
import { onMounted, shallowRef } from "vue";
import type { Field } from "../lib/field";
import { Model } from "../lib/model";
import { RequiredRule } from "../rules/required";
import ModalForm from "./helper/ModalForm.vue";
import { dangerToast } from "@/modules/bootstrap/lib/toast";

defineOptions({
    inheritAttrs: false,
});

type Props = {
    lat: Field;
    lng: Field;
    noLabel?: boolean;
    aspectRatio?: number;
    zoom?: number;
    manual?: boolean;
};
const {
    lat,
    lng,
    noLabel = false,
    aspectRatio = 4 / 3,
    zoom = 8,
    manual = false,
} = defineProps<Props>();

const apiKey = metadata()?.googleMapApiKey as string;

const mapWrapper = shallowRef<any>();
const modal = shallowRef<any>();

const additionalOptions: any = {};

enum GeolocationPositionError {
    PERMISSION_DENIED = 1,
    POSITION_UNAVAILABLE = 2,
    TIMEOUT = 3
};

function getLocation () {
    if (navigator.geolocation) {
        if (!lat.value) {
            navigator.geolocation.getCurrentPosition((position) => {
                lat.update(`${position.coords.latitude}`);
                lng.update(`${position.coords.longitude}`);
                mountMap();
            }, ({ code, message }) => {
                dangerToast(translate(`Geolocation : ${code === GeolocationPositionError.PERMISSION_DENIED ? 'Permission Denied' : code === GeolocationPositionError.POSITION_UNAVAILABLE ? 'Position Unavailable' : 'Timeout'}`), translate(message), "bottom-center");
            });
        } else {
            mountMap();
        }
    } else {
        if (!lat.value) {
            lat.update("0");
            lng.update("0");
        }
        mountMap();
    }
}

let map: any = null;
let marker: any = null;

const loader = new Loader({
    apiKey,
    version: "weekly",
    ...additionalOptions,
});

const mountMap = () => {
    const position = { lat: +lat.value, lng: +lng.value };

    const id = createIds("google-map-input");

    // biome-ignore lint/suspicious/noShadowRestrictedNames: <explanation>
    loader.importLibrary("maps").then(async ({ Map }) => {
        const { AdvancedMarkerElement } = await loader.importLibrary("marker");
        map = new Map(mapWrapper.value as HTMLElement, {
            center: position,
            zoom,
            mapId: id,
        });

        marker = new AdvancedMarkerElement({
            map,
            position,
            title: "Address",
            gmpDraggable: true,
        });

        marker.addListener("dragend", (event) => {
            const position = marker.position as google.maps.LatLng;
            lat.update(`${position.lat}`);
            lng.update(`${position.lng}`);
        });
    });
};

class ManualModel extends Model {
    get id (): Field {
        return this.field("id", translate("ID"), this.initData?.id ?? "x");
    }

    get lat (): Field {
        return this.field("lat", translate("Latitude"), this.initData?.lat ?? "");
    }

    get lng (): Field {
        return this.field("lng", translate("Longitude"), this.initData?.lng ?? "");
    }

    get rules (): any[] {
        return [[[this.lat, this.lng], RequiredRule]];
    }
}

const open = () => {
    modal.value?.open?.({ lat: lat.value, lng: lng.value });
};

const save = async (model: ManualModel, done: (onlyStop?: boolean) => void) => {
    const { LatLng } = await loader.importLibrary("core");
    lat.update(model.lat.value);
    lng.update(model.lng.value);
    marker.position = new LatLng(model.lat.value, model.lng.value);
    map.setCenter(marker.position);
    done();
};

onMounted(() => {
    getLocation();
});
</script>
<template>
    <div class="map-input-wrapper">
        <div
            class="google-map"
            ref="mapWrapper"
        ></div>
        <template v-if="manual">
            <Button
                class="btn-map"
                @click="open"
            >
                <Icon :path="mdiCrosshairsGps" />
            </Button>
        </template>
    </div>
    <template v-if="mdiCrosshairsGps">
        <ModalForm
            ref="modal"
            :model-class="ManualModel"
            :name="translate('Manual Location')"
            @save="save"
        >
            <template #="{ model }">
                <div class="mb-4">
                    <StringInput :field="model.lat" />
                </div>
                <div class="mb-4">
                    <StringInput :field="model.lng" />
                </div>
            </template>
        </ModalForm>
    </template>
</template>
<style
    scoped
    lang=scss
>
.map-input-wrapper {
    position: relative;

    .google-map {
        position: relative;
        width: 100%;
        aspect-ratio: v-bind(aspectRatio);
        z-index: 1;
    }

    .btn-map {
        position: absolute;
        bottom: 25px;
        left: 25px;
        z-index: 2;
    }
}
</style>
@/hooks/helper/strings
