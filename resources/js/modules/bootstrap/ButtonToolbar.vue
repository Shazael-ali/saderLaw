<template>
    <div class="btn-toolbar" role="toolbar" v-bind="$attrs">
        <slot></slot>
    </div>
</template>
<style lang="scss">
@use "@scss/bootstrap/base" as *;
@import "@node_modules/bootstrap/scss/button-group";
</style>
