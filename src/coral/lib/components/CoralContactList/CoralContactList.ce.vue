<script setup lang="ts">
import { computed } from "vue";
import { useCommonTheme, useSlottedContent } from "../../../../common/useful.ts";
import { get } from "@vueuse/core";
import { color_text_dark__dark, color_text_dark__light } from "../../../styling/figma-vars";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    },
});

const theme = useCommonTheme(props);

const slotted = useSlottedContent();

const isDarkTheme = computed(() => get(theme) === 'dark');
const textColor = computed(() => {
    return get(isDarkTheme) ? color_text_dark__dark : color_text_dark__light;
});

</script>

<template>
    <div class="list-container" part="base container">
        <slot name="heading" v-if="slotted.heading"></slot>
        <div class="coral-contact-list" part="list">
            <slot></slot>
        </div>
    </div>
</template>

<style lang="less" src="./CoralContactList.less"></style>

<style lang="less">
:host {
    --coral-contact-list-text-color: v-bind(textColor);
}
</style>
