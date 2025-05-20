<script setup lang="ts">
import { computed, type ComputedRef, inject, provide } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { useCommonTheme, useSlottedContent } from "../../../common/useful.ts";
import { get } from "@vueuse/core";
import { color_text_dark__dark, color_text_dark__light } from "../../styling/figma-vars";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    },
});

let theme: ComputedRef<string> | null = inject(commonThemeKey, null);
if (!theme) {
    theme = useCommonTheme(props);
    provide(commonThemeKey, theme);
}

const slotted = useSlottedContent();

const isDarkTheme = computed(() => get(theme) === 'dark');
const textColor = computed(() => {
    return get(isDarkTheme) ? color_text_dark__dark : color_text_dark__light;
});

</script>

<template>
    <div class="list-container">
        <slot name="heading" v-if="slotted.heading"></slot>
        <div class="coral-contact-list">
            <slot></slot>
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

.list-container {
    container-type: inline-size;
    display: flex;
    flex-direction: column;
    gap: @padding-x-l;
    //.responsive-container-prop(gap, @padding-l-g, @padding-l-g, @padding-x-l, @padding-x-l, @padding-x-l);
}

.coral-contact-list {
    display: grid;
    //grid-template-columns: repeat(2, 1fr);
    .responsive-container-prop(gap, @padding-base, @padding-base, @padding-base, @padding-l-g, @padding-l-g);
    .responsive-container-prop(grid-template-columns, 1fr, 1fr, repeat(2, 1fr), repeat(2, 1fr), repeat(2, 1fr));
}

::slotted([slot='heading']) {
    .reset-mp();
    .heading-2();
    color: v-bind(textColor);
    transition: color .4s;
}

</style>