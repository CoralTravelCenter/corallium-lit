<script setup lang="ts">

import { computed, ref } from "vue";
import { useCommonTheme } from "../../../../common/useful.ts";
import {
    color_text_dark__dark,
    color_text_dark__light,
    color_text_highlight__dark,
    color_text_highlight__light,
    footer_color_header_bg_elevation_level_2__dark,
    footer_color_header_bg_elevation_level_2__light
} from "../../../styling/figma-vars";
import { get } from "@vueuse/core";
import { type Themed, themedDefaults } from "../../../../common/component-props.ts";

interface Props extends Themed {

}

const props = withDefaults(defineProps<Props>(), { ...themedDefaults });

const theme = useCommonTheme(props);
const isDarkTheme = computed(() => get(theme) === 'dark');
const hasIcon = ref(false);
const hasAction = ref(false);

function slotHasContent(event: Event) {
    return (event.currentTarget as HTMLSlotElement).assignedElements().length > 0;
}

const backColor = computed(() => {
    return get(isDarkTheme) ? footer_color_header_bg_elevation_level_2__dark : footer_color_header_bg_elevation_level_2__light;
});
const actionLinkColor = computed(() => {
    return get(isDarkTheme) ? color_text_highlight__dark : color_text_highlight__light;
});
const textColor = computed(() => {
    return get(isDarkTheme) ? color_text_dark__dark : color_text_dark__light;
});

</script>

<template>
<div class="coral-contact" :class="{ 'has-icon': hasIcon, 'has-action': hasAction }" part="base card">
    <slot name="icon" @slotchange="hasIcon = slotHasContent($event)"></slot>
    <div class="info-action" part="content">
        <div class="info" part="info">
            <slot name="action-link"></slot>
            <slot name="details"></slot>
        </div>
        <slot name="action-button" @slotchange="hasAction = slotHasContent($event)"></slot>
    </div>
</div>
</template>

<style lang="less" src="./CoralContact.less"></style>

<style lang="less">
:host {
    --coral-contact-back-color: v-bind(backColor);
    --coral-contact-action-link-color: v-bind(actionLinkColor);
    --coral-contact-text-color: v-bind(textColor);
}
</style>
