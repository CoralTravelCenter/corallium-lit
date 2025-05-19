<script setup lang="ts">

import { useAttrs } from "vue";

defineOptions({
    inheritAttrs: false
});

const attrs = useAttrs();
const imgAttrs = (({ src }) => ({ src }))(attrs);

</script>

<template>
    <div class="coral-image">
        <img loading="lazy" v-bind="imgAttrs">
    </div>
</template>

<style lang="less">
@import "../../../common/mixins";
:host {
    display: contents;
}
.coral-image {
    position: relative;
    width: 100%;
    height: 100%;
}

img {
    position: absolute;
    z-index: -1;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}
</style>