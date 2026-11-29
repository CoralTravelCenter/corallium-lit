<script setup lang="ts">
import { useAttrs } from "vue";

defineOptions({
	inheritAttrs: false,
});

interface Props {
    src: string;
    alt?: string;
    geotag?: string;
    geotagPlace?: string;
}

withDefaults(defineProps<Props>(), {
    alt: ''
});

const attrs = useAttrs();

function imageAttributes() {
    const { slot, part, exportparts, ...imageAttrs } = attrs;
    return imageAttrs;
}
</script>

<template>
    <div class="coral-image" part="root base">
        <img part="image" loading="lazy" :src="src" :alt="alt" v-bind="imageAttributes()">
        <div v-if="geotag" class="tags-grid" part="geotag" :aria-label="`Геометка: ${ geotag }`">
            <coral-tag part="geotag-label" icon="ui--map--solid">{{ geotag }}</coral-tag>
        </div>
    </div>
</template>

<style lang="less" src="./CoralImage.less"></style>

<style lang="less">
:host {
    --coral-image-geotag-place: v-bind(geotagPlace);
}
</style>
