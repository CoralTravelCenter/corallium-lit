<script setup lang="ts">

import { computed, ref, watchEffect } from "vue";
import { useCommonTheme, useHostElement } from "../../../../common/useful.ts";
import IconSvgFilter from "../IconSvgFilter/IconSvgFilter.vue";
import { get, useEventListener } from "@vueuse/core";

import {
    border_radius_s_m,
    color_text_highlight__dark,
    color_text_highlight__light,
    footer_color_header_bg_accent_alt__dark,
    footer_color_header_bg_accent_alt__light
} from '../../../styling/figma-vars.js';
import { type Shaped, shapedDefaults, type Themed, themedDefaults } from "../../../../common/component-props.ts";
import type { ButtonShape } from "../../../../common/types.ts";

defineOptions({ inheritAttrs: false });

interface Props extends Themed, Shaped {
    icon: string;
    iconSize?: string;
    symbolSize?: string;
    backColor?: string;
    foreColor?: string;
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    ...shapedDefaults,
});

const theme = useCommonTheme(props);

const $host = useHostElement();

const iconFilterUniqueUrl = ref('none');
const repaintTransform = ref('none');

watchEffect(() => {
    const style = $host.value?.style;
    if (!style) return;
    style.setProperty('--fore-color', props.foreColor ?? '');
    style.setProperty('--back-color', props.backColor ?? '');
    style.setProperty('--icon-size', props.iconSize ?? '');
    style.setProperty('--symbol-size', props.symbolSize ?? '');
});

watchEffect(() => {
    const style = $host.value?.style;
    if (!style) return;
    const dark = theme.value === 'dark';
    style.setProperty('--fore-default-color', dark ? color_text_highlight__dark : color_text_highlight__light);
    style.setProperty('--back-default-color', dark ? footer_color_header_bg_accent_alt__dark : footer_color_header_bg_accent_alt__light);
});

useEventListener($host, 'transitionend', (e: TransitionEvent) => {
    if (e.target === get($host) && !e.pseudoElement && e.propertyName === 'color') {
        repaintTransform.value = repaintTransform.value === 'none' ? 'translateZ(0)' : 'none';
    }
});

const backBorderRadius = computed(() => {
    const valueMapping: Record<ButtonShape, string> = {
        pill: '50%',
        rounded: border_radius_s_m
    }
    return valueMapping[props.shape];
});

</script>

<template>
    <IconSvgFilter v-if="$host && icon" @update:filter-id="id => iconFilterUniqueUrl = `url(#${ id })`" :host="$host" :target="$host"/>
</template>

<style lang="less" src="./CoralIcon.less"></style>

<style lang="less">
:host {
    --coral-icon-back-border-radius: v-bind(backBorderRadius);
    --coral-icon-icon-filter-unique-url: v-bind(iconFilterUniqueUrl);
    --coral-icon-repaint-transform: v-bind(repaintTransform);
}
</style>
