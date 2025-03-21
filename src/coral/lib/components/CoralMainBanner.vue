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
    <div class="stack">
        <div class="layer visual"></div>
        <div class="layer geotag"></div>
        <div class="layer info">
            <div class="wording">
                <slot name="preface"></slot>
                <slot name="line"></slot>
                <slot name="subline"></slot>
            </div>
            <slot name="actions" v-if="slotted.actions"></slot>
        </div>
    </div>
</div>
</template>

<style lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";
@import "../../styling/typography";

:host {
    display: contents;
}
.coral-main-banner {
    //contain: strict;
    container-name: main-banner;
    container-type: inline-size;
    .stack {
        background: #def;
        // -------------------
        .responsive-container-prop(main-banner, aspect-ratio, 396/520, 608/320, 864/380, 1120/420, 1368/520);
        border-radius: @border-radius-m-d;
        display: grid;
        grid-template: 1fr / 1fr;
        > .layer {
            grid-area: 1 / 1 / -1 / -1;
            &.visual {

            }
            &.geotag {
                .responsive-container-prop(main-banner, padding, @padding-l-g, @padding-m-d, @padding-m-d, @padding-m-d, @padding-m-d);
            }
            &.info {
                .responsive-container-prop(main-banner, padding, @padding-l-g, 0 @padding-x-l, 0 @padding-x-x-x-x-l, 0 @padding-x-x-x-x-l, 0 @padding-x-x-x-x-l);
                display: flex;
                .responsive-container-prop(main-banner, gap, @padding-m-d, @padding-l-g, @padding-l-g, @padding-l-g, @padding-l-g);
                flex-direction: column;
                .responsive-container-prop(main-banner, justify-content, flex-start, center, center, center, center);
                align-items: flex-start;
                .wording {
                    display: flex;
                    gap: @padding-s-m;
                    flex-flow: column nowrap;
                }
            }
        }
    }
}

::slotted([slot='preface']) {
    .reset-mp();
    .responsive-container-mixin(main-banner, {.kv-placeholder-m}, {.kv-placeholder-m}, {.kv-placeholder-m}, {.kv-placeholder-m}, {.kv-placeholder-l});
}
::slotted([slot='line']) {
    .reset-mp();
    .responsive-container-mixin(main-banner, {.kv-line-s}, {.kv-line-s}, {.kv-line-m}, {.kv-line-m}, {.kv-line-l});
}
::slotted([slot='subline']) {
    .reset-mp();
    .responsive-container-mixin(main-banner, {.kv-subline-m}, {.kv-subline-m}, {.kv-subline-m}, {.kv-subline-m}, {.kv-subline-l});
}

</style>