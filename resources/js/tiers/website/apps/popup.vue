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

                <div>Who we are</div>
                <div>People</div>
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
                                <li>{{ item.local.title }}</li>
                            </div>

                        </ul>
                    </div>
                </div>
                <div>Resources</div>
                <div>Locations</div>
            </div>
        </div>
    </div>
</template>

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

<style lang="scss">
@import "@scss/bootstrap";

.close {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    height: 127px;
    margin-right: 90px;

}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
}

.logo {
    margin-right: 20px;
}

.buttons {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.buttons button {
    margin-right: 20px;
}

.sidebar-toggle {
    display: none;
}

.sidebar {
    position: fixed;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    transform: translateX(100%);
    transition: transform 0.3s ease-in-out;
}

.sidebar-open {
    transform: translateX(0);
}

.sidebar-content {
    padding: 20px;
    display: flex;
    justify-content: center;
    flex-direction: column;

    font-size: 25px;
    color: brown;
    font-weight: 600;
}

.sidebar-content div {
    margin-bottom: 10px;
}

.dropdown {

    position: relative;
    display: inline-block;
}

.dropdown ul {
    overflow-y: scroll;
    height: 118px;
    padding: 10px;
    width: 100%;
    padding: 10px 8px;
}

.dropdown li {
    padding: 10px;
    border-bottom: 1px solid #ccc;
    font-size: 18px;
    font-weight: 400;
}

.dropdown li:hover {
    background-color: #f2f2f2;
}

/* Media query for small screens */
@media (max-width: 1401px) {
    .buttons {
        display: none;
    }

    .sidebar-toggle {
        display: block;
    }
}

@media (max-width:750px) {
    .close {
        margin-right: 40px;
    }

}
</style>
