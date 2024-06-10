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
</template>

<script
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
