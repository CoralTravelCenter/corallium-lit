<script setup lang="ts">
import { useDefaultAttributes } from "../../../../common/useDefaultAttributes.ts";

import { computed, useTemplateRef, watchEffect } from "vue";
import { compute, useCommonTheme, useContainerLayout, useSlottedContent } from "../../../../common/useful.ts";
import { get } from "@vueuse/core";
import {
    color_text_dark__dark,
    color_text_dark__light,
    footer_color_header_bg_elevation_level_2__dark,
    footer_color_header_bg_elevation_level_2__light
} from "../../../styling/figma-vars";
import { layoutBreakpoints, type PictorialLayout, type PictorialTrait } from "../../../../common/types.ts";
import { type Themed, themedDefaults } from "../../../../common/component-props.ts";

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
const syncVisualDefaults = useDefaultAttributes();
watchEffect(() => syncVisualDefaults(Object.entries(get(slotted))
    .filter(([name]) => name.startsWith('visual'))
    .flatMap(([, elements]) => elements.slice(0, 1).map(element => ({
        element, attributes: { 'geotag-place': get(geotagPlace) }
    })))));

const backColor = computed(() => {
    return get(isDarkTheme) ? footer_color_header_bg_elevation_level_2__dark : footer_color_header_bg_elevation_level_2__light;
});
const textColor = computed(() => {
    return get(isDarkTheme) ? color_text_dark__dark : color_text_dark__light;
});

const suitableVisualSlot = computed(() => {
    const slottedContent = get(slotted);
    const layout_keys = Object.keys(layoutBreakpoints);
    const layouts2check = layout_keys.slice(layout_keys.indexOf(get(currentLayout)!));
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

<style lang="less" src="./CoralPictorial.less"></style>

<style lang="less">
:host {
    --coral-pictorial-info-section-percent: v-bind(infoSectionPercent);
    --coral-pictorial-back-color: v-bind(backColor);
    --coral-pictorial-text-color: v-bind(textColor);
    --coral-pictorial-pictorial-min-height: v-bind(pictorialMinHeight);
}
</style>
