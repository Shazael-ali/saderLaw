<script setup lang="ts">
import { define } from '@/modules/form3/lib/define';

define((model) => {
    model.addField('firstName').setName('first_name').setLabel('First Name')
    model.addField('lastName').setName('last_name').setLabel('Last Name');

    console.log(model.firstName)
})
</script>
<template>
    <div>Demo 3</div>
</template>
