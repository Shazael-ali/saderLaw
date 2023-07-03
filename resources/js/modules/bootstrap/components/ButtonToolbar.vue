<template>
    <div class="btn-toolbar" role="toolbar" v-bind="$attrs">
        <slot></slot>
    </div>
</template>
<style lang="scss">
@use "@scss/bootstrap/components/button-group" as *;
</style>
