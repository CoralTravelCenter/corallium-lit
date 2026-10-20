<script setup lang="ts">

import { computed, ref, watchEffect } from "vue";
import { useCommonTheme, useHostElement } from "../../../common/useful.ts";
import IconSvgFilter from "./IconSvgFilter.vue";
import { get, set, useCssVar, useEventListener } from "@vueuse/core";

import {
    border_radius_s_m,
    color_text_highlight__dark,
    color_text_highlight__light,
    footer_color_header_bg_accent_alt__dark,
    footer_color_header_bg_accent_alt__light
} from '../../styling/figma-vars.js';
import { type Shaped, shapedDefaults, type Themed, themedDefaults } from "../../../common/component-props.ts";
import type { ButtonShape } from "../../../common/types.ts";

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

const foreColor = useCssVar('--fore-color', $host);
const backColor = useCssVar('--back-color', $host);
const foreDefaultColor = useCssVar('--fore-default-color', $host);
const backDefaultColor = useCssVar('--back-default-color', $host);
const iconSize = useCssVar('--icon-size', $host, { initialValue: 'unset' });
const symbolSize = useCssVar('--symbol-size', $host, { initialValue: 'unset' });

watchEffect(() => {
    set(foreColor, props.foreColor);
    set(backColor, props.backColor);
    set(iconSize, props.iconSize);
    set(symbolSize, props.symbolSize);
});

watchEffect(() => {
    set(foreDefaultColor, get(theme) === 'dark' ? color_text_highlight__dark : color_text_highlight__light);
    set(backDefaultColor, get(theme) === 'dark' ? footer_color_header_bg_accent_alt__dark : footer_color_header_bg_accent_alt__light);
});

useEventListener($host, 'transitionend', (e: TransitionEvent) => {
    if (e.propertyName === 'color') {
        const h = get($host);
        if (h) {
            h.style.transform = h.style.transform ? '' : 'translateZ(0)';
        }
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
    <Teleport to="body" :disabled="!$host">
        <IconSvgFilter v-if="$host && icon" @update:filter-id="id => iconFilterUniqueUrl = `url(#${ id })`" :host="$host" :target="$host"/>
    </Teleport>
    <Teleport :to="$host" :disabled="!$host">
        <IconSvgFilter v-if="$host && icon" @update:filter-id="id => iconFilterUniqueUrl = `url(#${ id })`" :host="$host" :target="$host"/>
    </Teleport>
</template>

<style lang="less">
@import "../../styling/figma-vars";

:host {
    display: inline-grid;
    place-content: center;
    //border-radius: 50%;
    border-radius: v-bind(backBorderRadius);
    width: var(--icon-size, 56px);
    height: var(--icon-size, 56px);
    background: var(--back-color, var(--back-default-color, @footer-color-header-bg-accent-alt--light));
    color: var(--fore-color, var(--fore-default-color, @color-text-highlight--light));
    transition: color .2s, background-color .2s;
    &:before, &:after {
        width: var(--symbol-size, 24px);
        height: var(--symbol-size, 24px);
        filter: v-bind(iconFilterUniqueUrl);
    }
    &:before {
        content: var(--icon-content);
        background: var(--icon-url) center / cover no-repeat;
    }

}

</style>
