<script setup lang="ts">

import { type ComputedRef, inject, provide, ref, watchEffect } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { useCommonTheme, useHostElement } from "../../../common/useful.ts";
import IconSvgFilter from "./IconSvgFilter.vue";
import { get, set, useCssVar } from "@vueuse/core";

import {
    color_text_highlight__dark,
    color_text_highlight__light,
    footer_color_header_bg_accent_alt__dark,
    footer_color_header_bg_accent_alt__light
} from '../../styling/figma-vars.js';

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    },
    backColor: String,
    foreColor: String,
    icon: String,
    iconSize: String,
    symbolSize: String,
});

let theme: ComputedRef<string> | null = inject(commonThemeKey, null);
if (!theme) {
    theme = useCommonTheme(props);
    provide(commonThemeKey, theme);
}

const $host = useHostElement();

const iconFilterUniqueUrl = ref();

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
    border-radius: 50%;
    width: var(--icon-size, 56px);
    height: var(--icon-size, 56px);
    background: var(--back-color, var(--back-default-color, @footer-color-header-bg-accent-alt--light));
    color: var(--fore-color, var(--fore-default-color, @color-text-highlight--light));
    transition: color .4s, background-color .4s;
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