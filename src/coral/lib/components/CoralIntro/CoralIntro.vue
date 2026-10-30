<script setup lang="ts">
import { computed, type ComputedRef } from "vue";
import { useCommonTheme, useSlottedContent } from "../../../../common/useful.ts";
import { get } from "@vueuse/core";
// @ts-ignore
import { color_text_dark__dark, color_text_dark__light } from "../../../styling/figma-vars";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    }
});
const theme = useCommonTheme(props);

const slotted: ComputedRef = useSlottedContent();

const isDarkTheme = computed(() => get(theme) === 'dark');
const textColor = computed(() => {
    return get(isDarkTheme) ? color_text_dark__dark : color_text_dark__light;
});

</script>

<template>
<div class="coral-intro" part="root base" role="region" aria-label="Вводный блок">
    <slot name="heading" part="heading" v-if="slotted.heading">Heading</slot>
    <slot name="body" part="body" v-if="slotted.body">Bodies</slot>
    <slot name="actions" part="actions" v-if="slotted.actions"></slot>
</div>
</template>

<style scoped lang="less" src="./CoralIntro.less"></style>

<style lang="less">
:host {
    --coral-intro-text-color: v-bind(textColor);
}
</style>
