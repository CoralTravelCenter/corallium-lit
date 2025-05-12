<script setup lang="ts">
import { computed, type ComputedRef, inject, provide } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { useCommonTheme, useSlottedContent } from "../../../common/useful.ts";
import { get } from "@vueuse/core";
// @ts-ignore
import { color_text_dark__dark, color_text_dark__light } from "../../styling/figma-vars";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    }
});
let theme: ComputedRef<string> | null = inject(commonThemeKey, null);
if (!theme) {
    theme = useCommonTheme(props);
    provide(commonThemeKey, theme);
}

const slotted: ComputedRef = useSlottedContent();

const isDarkTheme = computed(() => get(theme) === 'dark');
const textColor = computed(() => {
    return get(isDarkTheme) ? color_text_dark__dark : color_text_dark__light;
});

</script>

<template>
<div class="coral-intro">
    <slot name="heading" v-if="slotted.heading">Heading</slot>
    <slot name="body" v-if="slotted.body">Bodies</slot>
    <slot name="actions" v-if="slotted.actions"></slot>
</div>
</template>

<style scoped lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";
@import "../../styling/typography";

:host {
    display: contents;
}

.coral-intro {
    container-name: coral-intro;
    container-type: inline-size;

    display: flex;
    flex-direction: column;
    gap: @padding-base;
}

::slotted([slot='heading']) {
    .reset-mp();
    .responsive-container-mixin({.heading-1}, {.heading-1}, {.heading-1}, {.heading-1}, {.heading-1});
    color: v-bind(textColor);
    transition: color .4s;
}
::slotted([slot='body']) {
    .reset-mp();
    color: v-bind(textColor);
    transition: color .4s;
}

</style>