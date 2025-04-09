<script setup lang="ts">

import { computed, type ComputedRef, inject, provide, ref, useTemplateRef, watchEffect } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { getOptionalAttrs, useCommonTheme, useContainerLayout, useSlottedContent } from "../../../common/useful.ts";
import IconSvgFilter from "./IconSvgFilter.vue";
import { get } from "@vueuse/core";
import { layoutBreakpoints, type Tone, validToneAttributes } from "../../../common/types.ts";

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
    const slottedContent = get(slotted);
    const layout_keys = Object.keys(layoutBreakpoints);
    const layouts2check = layout_keys.slice(layout_keys.indexOf(get(activeLayout)));
    const suitable_layout = layouts2check.find(layout_key => !!slottedContent[`visual-${layout_key}-${get(theme)}`]);
    return `visual-${suitable_layout}-${get(theme)}`;
});

const $visualSlot = useTemplateRef('visual-slot');

const wordingTone: ComputedRef<string> = computed(() => {
    const visualEl = get($visualSlot)?.assignedElements().at(0);
    let tone = 'dark';
    if (visualEl) {
        const visual_tone: Tone = getOptionalAttrs(visualEl, validToneAttributes, 'light') as Tone;
        tone = visual_tone === 'light' ? 'dark' : 'light';
    }
    return tone;
});

</script>

<template>
<div ref="el" class="coral-main-banner">
    <div class="stack">
        <div class="layer visual">
            <slot ref="visual-slot" :key="suitableVisualSlot" :name="suitableVisualSlot" v-if="!!slotted[suitableVisualSlot]"></slot>
<!--            <slot ref="visual-slot" name="visual-s-light" v-if="suitableVisualSlot === 'visual-s-light' && slotted['visual-s-light']"></slot>-->
<!--            <slot ref="visual-slot" name="visual-m-light" v-if="suitableVisualSlot === 'visual-m-light' && slotted['visual-m-light']"></slot>-->
<!--            <slot ref="visual-slot" name="visual-l-light" v-if="suitableVisualSlot === 'visual-l-light' && slotted['visual-l-light']"></slot>-->
<!--            <slot ref="visual-slot" name="visual-xl-light" v-if="suitableVisualSlot === 'visual-xl-light' && slotted['visual-xl-light']"></slot>-->
<!--            <slot ref="visual-slot" name="visual-xxl-light" v-if="suitableVisualSlot === 'visual-xxl-light' && slotted['visual-xxl-light']"></slot>-->
<!--            <slot ref="visual-slot" name="visual-s-dark" v-if="suitableVisualSlot === 'visual-s-dark' && slotted['visual-s-dark']"></slot>-->
<!--            <slot ref="visual-slot" name="visual-m-dark" v-if="suitableVisualSlot === 'visual-m-dark' && slotted['visual-m-dark']"></slot>-->
<!--            <slot ref="visual-slot" name="visual-l-dark" v-if="suitableVisualSlot === 'visual-l-dark' && slotted['visual-l-dark']"></slot>-->
<!--            <slot ref="visual-slot" name="visual-xl-dark" v-if="suitableVisualSlot === 'visual-xl-dark' && slotted['visual-xl-dark']"></slot>-->
<!--            <slot ref="visual-slot" name="visual-xxl-dark" v-if="suitableVisualSlot === 'visual-xxl-dark' && slotted['visual-xxl-dark']"></slot>-->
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
            <div class="wording" :class="wordingTone">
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
                //background: #def;
                // -------------------
                position: relative;
                z-index: -1;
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
                    color: @color-text-light--dark;
                    transition: color .4s;
                    &.dark {
                        color: @color-text-dark--light;
                    }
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

::slotted([slot^=visual-]) {
    display: block;
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

</style>