<script setup lang="ts">

import { useAttrs } from "vue";

defineOptions({
    inheritAttrs: false
});

interface Props {
    src: string;
    geotag?: string;
    geotagPlace?: string
}

withDefaults(defineProps<Props>(), {});

const attrs = useAttrs();

</script>

<template>
    <div class="coral-image" part="base">
        <img loading="lazy" :src="src" v-bind="attrs" part="image media">
        <div v-if="geotag" class="tags-grid" part="overlay geotag-region">
            <coral-tag icon="ui--map--solid" part="geotag">{{ geotag }}</coral-tag>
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
    display: contents;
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
