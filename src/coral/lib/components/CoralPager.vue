<script setup lang="ts">

import { type Themed, themedDefaults } from "../../../common/component-props.ts";
import { useCommonTheme } from "../../../common/useful.ts";
import { computed } from "vue";
import CoralNavButton from "./CoralNavButton.vue";
import { get } from "@vueuse/core";
import {
    color_pagination_bg_active__dark, color_pagination_bg_active__light,
    color_pagination_bg_default__dark,
    color_pagination_bg_default__light, color_pagination_bg_hover__dark, color_pagination_bg_hover__light
} from "../../styling/figma-vars";

interface Props extends Themed {
    scale?: 'discrete' | 'continuous' | 'off';
    shifters?: 'on' | 'off';
    itemsState?: number[];
    scrollState?: Record<string, number>
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    scale: 'discrete',
    shifters: 'on'
});

const theme = useCommonTheme(props);
const isDarkTheme = computed(() => get(theme) === 'dark');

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

</script>

<template>
<div class="container">
    <div class="coral-pager">
        <coral-nav-button v-if="isShiftersVisible" preset="left" :disabled="isItemActive(itemsState?.at(0))"></coral-nav-button>
        <div class="scale discrete" v-if="scale === 'discrete'">
            <span v-for="itemVisibilityFraction in itemsState" :class="{ active: isItemActive(itemVisibilityFraction) }"></span>
        </div>
        <coral-nav-button v-if="isShiftersVisible" preset="right" :disabled="isItemActive(itemsState?.at(-1))"></coral-nav-button>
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
                    background: v-bind(dotActiveColor);
                }
                &:hover {
                    background: v-bind(dotHoverColor);
                }
            }
        }
    }
}
</style>