<script setup lang="ts">

import { type Themed, themedDefaults } from "../../../../common/component-props.ts";
import { useCommonTheme } from "../../../../common/useful.ts";
import { computed, useTemplateRef, watchPostEffect } from "vue";
import { get } from "@vueuse/core";
import {
    color_pagination_bg_active__dark,
    color_pagination_bg_active__light,
    color_pagination_bg_default__dark,
    color_pagination_bg_default__light,
    color_pagination_bg_hover__dark,
    color_pagination_bg_hover__light
} from "../../../styling/figma-vars";
import type { ContinuousPagerState, PagerScale } from "../../../../common/types.ts";

defineOptions({ inheritAttrs: false });

interface Props extends Themed {
    scale?: PagerScale;
    shifters?: 'on' | 'off';
    shiftDisabled?: { prev: boolean; next: boolean };
    itemsState?: number[];
    scrollState?: ContinuousPagerState
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    scale: 'discrete',
    shifters: 'on',
    itemsState: () => [],
    scrollState: () => ({
        visibleFraction: 0,
        shiftFraction: 0
    })
});

const emit = defineEmits<{
    step: [direction: 'prev' | 'next'];
    select: [idx: number];
}>();

const theme = useCommonTheme(props);
const isDarkTheme = computed(() => get(theme) === 'dark');

const scaleMode = computed(() => {
    return props.scale;
});

const dotColor = computed(() => {
    return get(isDarkTheme) ? color_pagination_bg_default__dark : color_pagination_bg_default__light;
});
const dotActiveColor = computed(() => {
    return get(isDarkTheme) ? color_pagination_bg_active__dark : color_pagination_bg_active__light;
});
const dotHoverColor = computed(() => {
    return get(isDarkTheme) ? color_pagination_bg_hover__dark : color_pagination_bg_hover__light;
});

const isShiftersVisible = computed(() => props.shifters === 'on');

function isItemActive(i: number | undefined) {
    return Number(i) >= .5;
}

const discreteScale = useTemplateRef('discreteScale');
const firstActiveIndex = computed(() => props.itemsState.findIndex(isItemActive));

watchPostEffect(() => {
    const scale = discreteScale.value;
    const dot = scale?.children[firstActiveIndex.value];
    if (!scale || !dot) return;
    const bounds = scale.getBoundingClientRect();
    const active = dot.getBoundingClientRect();
    const padding = parseFloat(getComputedStyle(scale).paddingLeft);
    if (active.left < bounds.left + padding) scale.scrollLeft += active.left - bounds.left - padding;
    else if (active.right > bounds.right - padding) scale.scrollLeft += active.right - bounds.right + padding;
});

function isShiftDisabled(direction: 'prev' | 'next') {
    if (props.shiftDisabled) return props.shiftDisabled[direction];
    if (props.scale === 'continuous' && !props.itemsState.length) {
        const { visibleFraction, shiftFraction } = props.scrollState;
        if (visibleFraction <= 0 || visibleFraction >= 1) return true;
        return direction === 'prev' ? shiftFraction <= 0 : shiftFraction >= 1 - visibleFraction;
    }
    return isItemActive(props.itemsState.at(direction === 'prev' ? 0 : -1));
}

function dotPart(itemVisibilityFraction: number | undefined) {
    return isItemActive(itemVisibilityFraction) ? 'dot active-dot' : 'dot';
}

const scrollThumbWidth = computed(() => `${ props.scrollState.visibleFraction * 100 }%`);
const scrollThumbMarginLeft = computed(() => `${ props.scrollState.shiftFraction * 100 }%`);

</script>

<template>
<div class="container" part="container">
    <div class="coral-pager" part="pager base" role="navigation" aria-label="Пагинация">
        <coral-nav-button v-if="isShiftersVisible" preset="left" :disabled="isShiftDisabled('prev')"
                          part="shift shift-prev"
                          exportparts="button:shift-button, button:shift-prev-button"
                          label="Предыдущий элемент"
                          @click="emit('step', 'prev')"></coral-nav-button>
        <div ref="discreteScale" class="scale discrete" part="scale discrete-scale" v-if="scaleMode === 'discrete'">
            <button v-for="(itemVisibilityFraction, idx) in itemsState"
                    type="button"
                    :part="dotPart(itemVisibilityFraction)"
                    :class="{ active: isItemActive(itemVisibilityFraction) }"
                    :aria-label="`Перейти к элементу ${ idx + 1 }`"
                    :aria-current="isItemActive(itemVisibilityFraction) ? 'true' : undefined"
                    @click="emit('select', idx)"></button>
        </div>
        <div class="scale continuous" part="scale continuous-scale track" v-else-if="scaleMode === 'continuous'">
            <span part="thumb"></span>
        </div>
        <coral-nav-button v-if="isShiftersVisible" preset="right" :disabled="isShiftDisabled('next')"
                          part="shift shift-next"
                          exportparts="button:shift-button, button:shift-next-button"
                          label="Следующий элемент"
                          @click="emit('step', 'next')"></coral-nav-button>
    </div>
</div>
</template>

<style lang="less" src="./CoralPager.less"></style>

<style lang="less">
:host {
    --coral-pager-dot-color: v-bind(dotColor);
    --coral-pager-dot-active-color: v-bind(dotActiveColor);
    --coral-pager-dot-hover-color: v-bind(dotHoverColor);
    --coral-pager-scroll-thumb-width: v-bind(scrollThumbWidth);
    --coral-pager-scroll-thumb-margin-left: v-bind(scrollThumbMarginLeft);
}
</style>
