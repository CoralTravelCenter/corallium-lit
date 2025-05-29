<script setup lang="ts">

import { type Themed, themedDefaults } from "../../../common/component-props.ts";
import { useCommonTheme } from "../../../common/useful.ts";
import { computed } from "vue";
import { get } from "@vueuse/core";
import {
    color_pagination_bg_active__dark, color_pagination_bg_active__light,
    color_pagination_bg_default__dark,
    color_pagination_bg_default__light, color_pagination_bg_hover__dark, color_pagination_bg_hover__light
} from "../../styling/figma-vars";
import type { ContinuousPagerState, PagerScale } from "../../../common/types.ts";

interface Props extends Themed {
    scale?: PagerScale;
    shifters?: 'on' | 'off';
    itemsState?: number[];
    scrollState?: ContinuousPagerState
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    scale: 'discrete',
    shifters: 'on'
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

const scrollThumbWidth = computed(() => `${ props.scrollState!.visibleFraction * 100 }%`);
const scrollThumbMarginLeft = computed(() => `${ props.scrollState!.shiftFraction * 100 }%`);

</script>

<template>
<div class="container">
    <div class="coral-pager">
        <coral-nav-button v-if="isShiftersVisible" preset="left" :disabled="isItemActive(itemsState?.at(0))"
                          @click="emit('step', 'prev')"></coral-nav-button>
        <div class="scale discrete" v-if="scaleMode === 'discrete'">
            <span v-for="(itemVisibilityFraction, idx) in itemsState"
                  :class="{ active: isItemActive(itemVisibilityFraction) }"
                  @click="emit('select', idx)"></span>
        </div>
        <div class="scale continuous" v-if="scaleMode === 'continuous'">
            <span></span>
        </div>
        <coral-nav-button v-if="isShiftersVisible" preset="right" :disabled="isItemActive(itemsState?.at(-1))"
                          @click="emit('step', 'next')"></coral-nav-button>
    </div>
</div>
</template>

<style lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";

:host {
    display: contents;
}
.container {
    container-type: inline-size;
}
.coral-pager {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: @padding-base;
    .shift {
        flex: 0 0 auto;
    }
    .scale {
        &.discrete {
            display: flex;
            align-items: center;
            gap: @padding-x-s;
            >* {
                display: inline-block;
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background-color: v-bind(dotColor);
                cursor: pointer;
                &.active {
                    background-color: v-bind(dotActiveColor);
                }
                &:hover {
                    background-color: v-bind(dotHoverColor);
                }
            }
        }
        &.continuous {
            flex: 1;
            display: flex;
            height: 12px;
            padding: 1px;
            border-radius: 100px;
            background-color: v-bind(dotColor);
            >span {
                flex: 0 0 auto;
                border-radius: 100px;
                background-color: v-bind(dotActiveColor);
                width: v-bind(scrollThumbWidth);
                margin-left: v-bind(scrollThumbMarginLeft);
            }
        }
    }
}
</style>