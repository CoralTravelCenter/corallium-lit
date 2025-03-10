<script setup lang="ts">

import { ref } from "vue";

const some_value = ref('Das Knopf');

</script>

<template>
    <button>{{ some_value }}</button>
</template>

<style lang="less">
    :host {
        display: contents;
    }
</style>