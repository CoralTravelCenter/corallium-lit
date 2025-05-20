<script setup lang="ts">
import { computed, type ComputedRef, inject, provide, watchEffect } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { useCommonTheme, useSlottedContent } from "../../../common/useful.ts";
import { get } from "@vueuse/core";
import { color_text_dark__dark, color_text_dark__light } from "../../styling/figma-vars";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    },
    itemsTrait: String
});

let theme: ComputedRef<string> | null = inject(commonThemeKey, null);
if (!theme) {
    theme = useCommonTheme(props);
    provide(commonThemeKey, theme);
}
const isDarkTheme = computed(() => get(theme) === 'dark');

const slotted = useSlottedContent();

const textColor = computed(() => {
    return get(isDarkTheme) ? color_text_dark__dark : color_text_dark__light;
});

watchEffect(() => {
    if (props.itemsTrait) {
        for (const el of get(slotted).default) {
            el.setAttribute('trait', props.itemsTrait);
        }
    }
});

</script>

<template>
<div class="container">
    <div class="coral-collection">
        <slot name="heading" v-if="slotted.heading"></slot>
        <div class="items-container">
            <slot></slot>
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
}

.coral-collection {
    display: flex;
    flex-direction: column;
    gap: @padding-x-l;
}

.items-container {
    display: grid;
    gap: @padding-l-g;
    //grid-template-columns: repeat(4,1fr);
    grid-template-columns: repeat(auto-fit, minmax(20%, auto));
}

::slotted([slot='heading']) {
    .reset-mp();
    .heading-2();
    color: v-bind(textColor);
    transition: color .4s;
}

</style>