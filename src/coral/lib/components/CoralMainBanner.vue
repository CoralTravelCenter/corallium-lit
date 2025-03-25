<script setup lang="ts">

import { computed, type ComputedRef, inject, provide, ref, useTemplateRef } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { useCommonTheme, useContainerLayout, useSlottedContent } from "../../../common/useful.ts";
import IconSvgFilter from "./IconSvgFilter.vue";
import { get } from "@vueuse/core";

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

const $el = useTemplateRef('el');

const $landmark = useTemplateRef('landmark');
const iconFilterUniqueUrl = ref();

const slotted: ComputedRef = useSlottedContent();

const activeLayout: ComputedRef = useContainerLayout($el);

const suitableVisualSlot = computed(() => {
    let ideal_slot = `visual-${get(activeLayout)}-${get(theme)}`;
    if (!get(slotted)[ideal_slot]) {

    }
    return ideal_slot;
});

</script>

<template>
<div ref="el" class="coral-main-banner">
    <div class="stack">
        <div class="layer visual">
            <slot :name="suitableVisualSlot" v-if="slotted[suitableVisualSlot]"></slot>
        </div>
        <div class="layer geotag" v-if="slotted.geotag">
            <Teleport :to="$landmark" :disabled="!$landmark">
                <IconSvgFilter v-if="$landmark" @update:filter-id="id => iconFilterUniqueUrl = `url(#${ id })`" :host="$landmark!" :target="$landmark!"/>
            </Teleport>
            <div class="landmark" ref="landmark" icon-prefix="ui--map--solid">
                <slot name="geotag"></slot>
            </div>
        </div>
        <div class="layer info">
            <div class="wording">
                <slot name="preface" v-if="slotted.preface"></slot>
                <slot name="line" v-if="slotted.line"></slot>
                <slot name="subline" v-if="slotted.subline"></slot>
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
        .responsive-container-prop(main-banner, aspect-ratio, 396/520, 608/320, 864/380, 1120/420, 1368/520);
        border-radius: @border-radius-m-d;
        overflow: hidden;
        display: grid;
        grid-template: 1fr / 1fr;
        > .layer {
            grid-area: 1 / 1 / -1 / -1;
            &.visual {
                background: #def;
                // -------------------
            }
            &.geotag {
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
                .responsive-container-prop(main-banner, padding, @padding-l-g, @padding-m-d, @padding-m-d, @padding-m-d, @padding-m-d);
                .responsive-container-prop(main-banner, align-items, flex-start, flex-end, flex-end, flex-end, flex-end);
                .responsive-container-prop(main-banner, font-size, 12px, 12px, 12px, 16px, 16px);
                .landmark {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 10px;
                    background: fade(white, 80%);
                    color: @color-text-alt--light;
                    border-radius: @border-radius-button;
                    &:before {
                        content: '';
                        width: 24px;
                        height: 24px;
                        background: var(--icon-prefix-url) center / cover no-repeat;
                        filter: v-bind(iconFilterUniqueUrl);
                    }
                }
            }
            &.info {
                .responsive-container-prop(main-banner, padding, @padding-l-g, 0 @padding-x-l, 0 @padding-x-x-x-x-l, 0 @padding-x-x-x-x-l, 0 @padding-x-x-x-x-l);
                .responsive-container-prop(main-banner, gap, @padding-m-d, @padding-l-g, @padding-l-g, @padding-l-g, @padding-l-g);
                .responsive-container-prop(main-banner, justify-content, flex-start, center, center, center, center);
                display: flex;
                flex-direction: column;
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