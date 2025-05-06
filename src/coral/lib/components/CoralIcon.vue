<script setup lang="ts">

import { type ComputedRef, inject, provide, ref, watchEffect } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { useCommonTheme, useHostElement } from "../../../common/useful.ts";
import IconSvgFilter from "./IconSvgFilter.vue";
import { set, useCssVar } from "@vueuse/core";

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
const iconSize = useCssVar('--icon-size', $host, { initialValue: 'unset' });
const symbolSize = useCssVar('--symbol-size', $host, { initialValue: 'unset' });

watchEffect(() => {
    set(foreColor, props.foreColor);
    set(backColor, props.backColor);
    set(iconSize, props.iconSize);
    set(symbolSize, props.symbolSize);
});

</script>

<template>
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
    background: var(--back-color, @footer-color-header-bg-accent-alt--light);
    color: var(--fore-color, @color-text-highlight--light);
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