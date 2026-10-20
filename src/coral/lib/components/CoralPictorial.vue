<script setup lang="ts">

import { computed, type ComputedRef, useTemplateRef, watchEffect } from "vue";
import { compute, useCommonTheme, useContainerLayout, useSlottedContent } from "../../../common/useful.ts";
import { get } from "@vueuse/core";
import {
    color_text_dark__dark,
    color_text_dark__light,
    footer_color_header_bg_elevation_level_2__dark,
    footer_color_header_bg_elevation_level_2__light
} from "../../styling/figma-vars";
import { layoutBreakpoints, type PictorialLayout, type PictorialTrait } from "../../../common/types.ts";
import { type Themed, themedDefaults } from "../../../common/component-props.ts";

interface Props extends Themed {
    trait?: PictorialTrait;
    layout?: PictorialLayout;
    infoFraction?: string
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
});

const theme = useCommonTheme(props);
const isDarkTheme = computed(() => get(theme) === 'dark');

const slotted = useSlottedContent();

const infoFractionDefault = computed(() => {
    return { plain: '1/2', vivid: '.382' }[(props.trait ?? 'plain')];
});
const infoSectionFraction = computed(() => {
    return compute(props.infoFraction!) ?? compute(get(infoFractionDefault)) ?? 0.5;
});
const infoSectionPercent = computed(() => {
    return `${ get(infoSectionFraction) * 100 }%`;
});
const pictorialMinHeight = computed(() => {
    return `${ (1 - get(infoSectionFraction)) * 100 / (16 / 9) }cqi`;
});

const klass = computed(() => {
    const layout = props.layout ?? 'normal';
    return {
        [props.trait ?? 'plain']: !!(props.trait ?? true),
        [layout]: !!layout
    }
});

const $container = useTemplateRef('container');
const currentLayout = useContainerLayout($container);

const geotagPlace = computed(() => {
    if (['phone', 'tablet'].includes(get(currentLayout)!)) {
        return 'start start';
    } else {
        return (props.layout ?? 'normal') === 'normal' ? 'start start' : 'start end';
    }
});
watchEffect(() => {
    const slottedContent = get(slotted);
    for (const slotName in slottedContent) {
        if (slotName.match(/^visual/)) {
            const slottedVisual = slottedContent[slotName].at(0);
            if (slottedVisual) {
                slottedVisual.setAttribute('geotag-place', get(geotagPlace));
            }
        }
    }
});

const backColor = computed(() => {
    return get(isDarkTheme) ? footer_color_header_bg_elevation_level_2__dark : footer_color_header_bg_elevation_level_2__light;
});
const textColor = computed(() => {
    return get(isDarkTheme) ? color_text_dark__dark : color_text_dark__light;
});

const activeLayout: ComputedRef = useContainerLayout($container);
const suitableVisualSlot = computed(() => {
    const slottedContent = get(slotted);
    const layout_keys = Object.keys(layoutBreakpoints);
    const layouts2check = layout_keys.slice(layout_keys.indexOf(get(activeLayout)));
    const suitable_layout = layouts2check.find(layout_key => !!slottedContent[`visual-${layout_key}`]);
    return `visual-${suitable_layout}`;
});

</script>

<template>
<div ref="container" class="container" part="container">
    <div class="coral-pictorial" :class="klass" part="base card">
        <div class="layer visual" part="visual">
            <component is="slot" :key="suitableVisualSlot" :name="suitableVisualSlot"/>
        </div>
        <div class="layer textual" part="textual">
            <div class="info-actions" part="info">
                <slot name="heading" v-if="slotted.heading"></slot>
                <slot name="body" v-if="slotted.body"></slot>
                <div class="actions-with-cta" v-if="slotted.actions || slotted.cta" part="actions">
                    <slot name="cta" v-if="slotted.cta"></slot>
                    <slot name="actions" v-if="slotted.actions"></slot>
                </div>
            </div>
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
.container {
    container-type: inline-size;
    .grid-stack();
    //scroll-snap-align: start;
}
.coral-pictorial {
    border-radius: @border-radius-m-d;
    overflow: hidden;

    &.plain {
        display: flex;
        &.normal {
            .responsive-container-prop(flex-direction, column, column, row, row, row);
        }
        &.alt {
            .responsive-container-prop(flex-direction, column, column, row-reverse, row-reverse, row-reverse);
        }
        .visual {
            aspect-ratio: 16 / 9;
            flex: 1;
            .responsive-container-prop(max-width, 100%, 100%, unset, unset, unset);
        }
        .textual {
            .grid-stack();
            //flex-grow: 1;
            .responsive-container-prop(flex-grow, 1, 1, unset, unset, unset);
            flex-basis: v-bind(infoSectionPercent);
        }
        .info-actions {
            box-sizing: border-box;
            //background: @footer-color-header-bg-elevation-level-2--light;
            background-color: v-bind(backColor);
            color: v-bind(textColor);
        }
    }
    &.vivid {
        .grid-stack();
        position: relative;
        .responsive-container-prop(min-height, unset, unset, v-bind(pictorialMinHeight), v-bind(pictorialMinHeight), v-bind(pictorialMinHeight));
        &.normal {
            .textual {
                justify-content: flex-end;
            }
        }

        &.alt {
            .textual {
                .responsive-container-prop(justify-content, flex-end, flex-end, flex-start, flex-start, flex-start);
            }
        }

        .visual {
            z-index: -1;
        }

        .textual {
            padding: @padding-x-s;
            .responsive-container-prop(padding, (382/618 * 100%) @padding-x-s @padding-x-s, (382/618 * 100%) @padding-x-s @padding-x-s, @padding-x-s, @padding-x-s, @padding-x-s);
            display: flex;
            .responsive-container-prop(flex-direction, column, column, row, row, row);
            .info-actions {
                box-sizing: border-box;
                .responsive-container-prop(height, unset, unset, 100%, 100%, 100%);
                .responsive-container-prop(width, unset, unset, v-bind(infoSectionPercent), v-bind(infoSectionPercent), v-bind(infoSectionPercent));
                background: fade(@footer-color-header-bg-elevation-level-1--dark, 50%);
                color: white;
                backdrop-filter: blur(32px);
                border-radius: 16px;
            }
        }
    }

    .layer.visual {
        position: relative;
    }

    .info-actions {
        display: flex;
        flex-direction: column;
        gap: @padding-base;
        //.responsive-container-prop(gap, @padding-x-s, @padding-s-m, @padding-base, @padding-base, @padding-base);
        .responsive-container-prop(padding, @padding-base @padding-l-g, @padding-base @padding-l-g, @padding-x-l @padding-x-x-l, @padding-x-l @padding-x-x-l, @padding-x-l @padding-x-x-l);
        .actions-with-cta {
            margin-top: auto;
            display: flex;
            flex-direction: column;
            gap: @padding-base;
        }
    }

}

::slotted([slot='heading']) {
    .reset-mp();
    .responsive-container-mixin({.heading-5}, {.heading-4}, {.heading-3}, {.heading-2}, {.heading-2});
}
::slotted([slot='body']) {
    .reset-mp();
    .body-text();
}
::slotted([slot='cta']) {
    .reset-mp();
    .body-text-strong();
}

</style>
