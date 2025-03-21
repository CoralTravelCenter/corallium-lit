<script setup lang="ts">

import { type ComputedRef, inject, provide } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { useCommonTheme, useSlottedContent } from "../../../common/useful.ts";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    }
});
let theme: ComputedRef<string> | null = inject(commonThemeKey, null);
if (!theme) {
    theme = useCommonTheme(props);
    provide(commonThemeKey, theme);
}

const slotted = useSlottedContent();

</script>

<template>
<div class="coral-main-banner">
    <div class="layer visual"></div>
    <div class="layer geotag"></div>
    <div class="layer info">
        <slot name="actions" v-if="slotted.actions"></slot>
    </div>
</div>
</template>

<style lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";

:host {
    display: contents;
}
.coral-main-banner {
    background: #def;
    //---------------
    contain: strict;
    container-name: main-banner;
    container-type: size;
    aspect-ratio: 1368/520;
    border-radius: @border-radius-m-d;
    display: grid;
    grid-template: 1fr / 1fr;
    > .layer {
        grid-area: 1 / 1 / -1 / -1;
        &.visual {

        }
        &.geotag {
            //padding: @padding-m-d;
            .responsive-container-prop(main-banner, padding, @padding-l-g, @padding-m-d, @padding-m-d, @padding-m-d, @padding-m-d);
        }
        &.info {
            padding: 0 @padding-x-x-x-x-l;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
        }
    }
}
</style>