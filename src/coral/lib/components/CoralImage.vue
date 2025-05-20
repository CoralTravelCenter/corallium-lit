<script setup lang="ts">

import { useAttrs } from "vue";

defineOptions({
    inheritAttrs: false
});

const attrs = useAttrs();
const imgAttrs = (({ src }) => ({ src }))(attrs);

defineProps({
    geotag: String,
    geotagPlace: String
});

</script>

<template>
    <div class="coral-image">
        <img loading="lazy" v-bind="imgAttrs">
        <div v-if="geotag" class="tags-grid">
            <coral-tag icon="ui--map--solid">{{ geotag }}</coral-tag>
        </div>
    </div>
</template>

<style lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";

:host {
    display: contents;
}
.coral-image {
    container-type: inline-size;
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

.tags-grid {
    position: absolute;
    inset: 0;
    display: grid;
    padding: @padding-base;
    place-items: v-bind(geotagPlace);
}

</style>