<script setup lang="ts">
import { createModel } from '@/modules/form/hooks/model';
import { ref } from 'vue';
import { AuthorModel } from './author-model';
import StringInput from '@/modules/form/components/StringInput.vue';
import TextInput from '@/modules/form/components/TextInput.vue';
import ImageUploader from '@/modules/upload/components/ImageUploader.vue';

type Props = {
    data: any
}

const props = defineProps<Props>()

const [model, newModel, destroyModel] = createModel(AuthorModel)

const image = ref<any>(props.data?.image ?? null)
const name = ref<any>(props.data?.name ?? "")

const onImage = (imageData: any) => {
    image.value = imageData
}

newModel(props.data?.form)

defineExpose({ image: () => image.value, name: () => name.value, validate: () => model.value?.validate(), form: () => model.value?.data, messages: () => model.value?.errors })
</script>
<template>
    <div class="row">
        <div class="col-md-6">
            <div v-if="model">
                <StringInput :field="model.name" />
                <TextInput :field="model.bio" />
            </div>
        </div>
        <div class="col-md-6">
            <ImageUploader
                crop
                :aspect-ratio="1"
                @image="onImage"
                :url="image"
            ></ImageUploader>
            <input
                v-model="name"
                placeholder="Author Name"
            >
        </div>
    </div>
</template>
