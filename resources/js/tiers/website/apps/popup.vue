<script
    setup
    lang="ts"
>
import { ref } from 'vue'
const sidebarOpen = ref(false)
const dropdownOpen = ref(false)

const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value
}

const toggleDropdown = () => {
    dropdownOpen.value = !dropdownOpen.value
}

type Props = {
    content: any
}
const { content } = defineProps<Props>()
console.log(content)
</script>

<template>
    <div class="header">
        <div
            class="sidebar-toggle"
            @click="toggleSidebar"
        >
            <web-icon path="mdiMenu"></web-icon>
        </div>
        <div :class="{ 'sidebar': true, 'sidebar-open': sidebarOpen }">
            <div
                class="close "
                @click="toggleSidebar"
            ><web-icon path="mdiWindowClose"></web-icon></div>
            <div class="sidebar-content">

                <div>
                    <a href="/default/content?id=cms.contents.default.about">Who we are</a>
                </div>
                <div>
                    <a href="default/contents?type=people">People</a>
                </div>
                <div>
                    <div
                        class="dropdown w-100"
                        @click="toggleDropdown"
                    >
                        Practice Areas
                        <span><web-icon path="mdiMenuDown"></web-icon></span>
                        <ul v-if="dropdownOpen">
                            <div
                                v-for="(item, title, index) in content"
                                :key="index"
                            >
                                <li><a :href="item.url">{{ item.local.title }}</a></li>
                            </div>

                        </ul>
                    </div>
                </div>
                <div>
                    <a href="/default/content?id=cms.contents.default.resources">Resources</a>
                </div>
                <div>
                    <a href="/default/content?id=cms.contents.default.location">Locations</a>
                </div>
                <div>
                    <a href="/default/content?id=cms.contents.default.contact">Contact Us</a>
                </div>
            </div>
        </div>
    </div>
</template>



<style lang="scss">
@import "@scss/bootstrap";



.close {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    height: 127px;
    margin-right: $close-margin-right;

    @media (max-width: $media-max-width-tiny) {
        margin-right: $close-margin-right-small;
    }
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $header-padding;

    .logo {
        margin-right: $button-margin-right;
    }

    .buttons {
        display: flex;
        justify-content: space-between;
        align-items: center;

        button {
            margin-right: $button-margin-right;
        }

        @media (max-width: $media-max-width-small) {
            display: none;
        }
    }
}

.sidebar-toggle {
    display: none;

    @media (max-width: $media-max-width-small) {
        display: block;
    }
}

.sidebar {
    position: fixed;
    top: 0;
    right: 0;
    width: $sidebar-width;
    height: $sidebar-height;
    background-color: $sidebar-bg-color;
    transform: translateX(100%);
    transition: $sidebar-transition;

    &-open {
        transform: translateX(0);
    }

    .sidebar-content {
        padding: $header-padding;
        display: flex;
        justify-content: center;
        flex-direction: column;
        font-size: $font-size;
        color: $font-color;
        font-weight: $font-weight;

        div {
            margin-bottom: $dropdown-item-padding;

            a {
                text-decoration: none;
            }
        }

        .dropdown {
            position: relative;
            display: inline-block;

            ul {
                overflow-y: scroll;
                height: $dropdown-height;
                padding: $dropdown-padding;
                width: 100%;

                li {
                    padding: $dropdown-item-padding;
                    border-bottom: $dropdown-item-border;
                    font-size: 18px;
                    font-weight: 400;
                    text-transform: uppercase;

                    &:hover {
                        background-color: $dropdown-item-hover-bg;
                    }
                }
            }
        }
    }
}
</style>
