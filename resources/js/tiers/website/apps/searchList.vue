<script
    setup
    lang="ts"
>
import Icon from "@/components/Icon.vue";
import { vClickOutside } from "@/directives/click-outside";
import { vDebounce } from "@/directives/debounce";
import { api } from "@/lib/api";
import { translate } from "@/lib/metadata";
import { mdiMagnify } from "@/lib/icons";
import { ref, shallowRef } from "vue";
const xhrController = shallowRef<any>();
const list = shallowRef<any>();
const active = ref<boolean>(false);
const search = (keyword) => {
    if (keyword.length > 0) {
        if (xhrController.value) {
            xhrController.value.abort();
        }
        api()
            .get(`/search?keyword=${keyword.replace(/\s+/g, "+")}&expand=local,url&fields=id,local.title,url`, {
                request (xhr) {
                    xhrController.value = xhr;
                },
            })
            .then(({ data }: any) => {
                list.value = data;
                console.log(list.value);
                active.value = true;
            })
            .finally(() => {
                xhrController.value = undefined;
            });
    } else {
        list.value = undefined;
        close();
    }
};
const activate = () => {
    active.value = true;
};
const close = () => {
    active.value = false;
};
</script>
<template>
    <div
        class="search-component"
        v-click-outside="close"
    >
        <div
            class="search-box"
            role="button"
        >
            <input
                :placeholder="translate('Search Item')"
                v-debounce="search"
                @focus="activate"
            >
            <Icon :path="mdiMagnify" />
        </div>
        <template v-if="active && Array.isArray(list)">
            <div class="result-box">
                <template v-if="list.length > 0">
                    <div class="items">
                        <template
                            v-for="item in list"
                            :key="item.id"
                        >
                            <a
                                :href="item.url"
                                class="item"
                            >
                                <div
                                    class="name"
                                    v-for="title in item.local"
                                >
                                    {{ title }}
                                </div>
                            </a>
                        </template>
                    </div>
                </template>
                <template v-else>
                    <div class="text-muted p-3">{{ translate('No Search Result') }}</div>
                </template>
            </div>
        </template>
    </div>
</template>
<style
    scoped
    lang="scss"
>
@import "@scss/bootstrap";
@import "@scss/mixins/placeholder";

.search-component {
    position: relative;

    .search-box {
        position: relative;
        height: 40px;
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 20px;
        border-radius: 20px;
        background: $gray;
        overflow: hidden;
        padding: 0 20px;

        @include xs {}

        &,
        * {
            user-select: none;
        }

        input {
            flex: auto;
            background: transparent;
            border: none;
            width: 100%;

            @include placeholder {
                /* color: $placeholder; */
                font-size: 16px;
                font-style: normal;
                font-weight: 400;
                line-height: normal;
                text-transform: capitalize;
            }

            &:focus-visible {
                outline: none;
            }
        }
    }

    .result-box {
        position: absolute;
        display: block;
        top: 50px;
        left: 50%;
        width: 100%;
        height: auto;
        transform: translateX(-50%);
        background: $white;
        border-radius: 10px;
        box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16);

        .items {
            position: relative;
            display: flex;
            flex-direction: column;

            .item {
                text-decoration: none;
                position: relative;

                min-height: 30px;
                transition: all 0.25s ease;

                &:before {
                    content: "";
                    display: block;
                    width: 35%;
                    min-height: 100%;
                    background: var(--image) no-repeat center;
                    background-size: 90% auto;
                }

                .name {
                    flex: auto;
                    position: relative;
                    display: flex;
                    flex-direction: row;
                    align-items: center;
                    padding: 0 25px;
                    font-size: 16px;
                    color: $black;
                }

                &:hover {
                    .name {
                        color: $primary;
                    }
                }
            }
        }
    }
}
</style>


<!-- <script
    setup
    lang="ts"
>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const items = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Another Item' },
    { id: 4, name: 'Something Else' }
];

const filteredItems = computed(() => {
    return items.filter(item => {
        return item.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    });
});
</script>

<template>
    <div>
        <input
            type="text"
            v-model="searchQuery"
            placeholder="Search..."
        >
        <ul>
            <li
                v-for="item in filteredItems"
                :key="item.id"
            >{{ item.name }}</li>
        </ul>
    </div>
</template> -->
