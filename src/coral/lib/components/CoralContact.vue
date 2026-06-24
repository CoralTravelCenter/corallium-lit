<script setup lang="ts">

import { computed } from "vue";
import { useCommonTheme } from "../../../common/useful.ts";
import {
    color_text_dark__dark,
    color_text_dark__light,
    color_text_highlight__dark,
    color_text_highlight__light,
    footer_color_header_bg_elevation_level_2__dark,
    footer_color_header_bg_elevation_level_2__light
} from "../../styling/figma-vars";
import { get } from "@vueuse/core";
import { type Themed, themedDefaults } from "../../../common/component-props.ts";

interface Props extends Themed {

}

const props = withDefaults(defineProps<Props>(), { ...themedDefaults });

const theme = useCommonTheme(props);
const isDarkTheme = computed(() => get(theme) === 'dark');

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
<div class="coral-contact" part="base card">
    <slot name="icon"></slot>
    <div class="info-action" part="content">
        <div class="info" part="info">
            <slot name="action-link"></slot>
            <slot name="details"></slot>
        </div>
        <slot name="action-button"></slot>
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

.coral-contact {
    container-type: inline-size;
    height: 100%;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: 16px;
    padding: 24px;
    background: v-bind(backColor);
    border-radius: @border-radius-l-g;
    transition: background-color .4s;
    .info-action {
        display: grid;
        //grid-template-columns: 1fr auto;
        grid-template-columns: 1fr;
        align-content: space-between;
        align-self: stretch;
        @container (min-width: 396px) {
            grid-template-columns: 1fr auto;
        }
        align-items: center;
        gap: 24px;
        .info {
            display: flex;
            flex-direction: column;
            gap: @padding-x-s;
        }
    }
}
::slotted([slot='icon']) {
    align-self: start;
    @container (min-width: 396px) {
        align-self: unset;
    }
}
::slotted([slot='action-link']) {
    .heading-4();
    text-decoration: none;
    color: v-bind(actionLinkColor);
}
::slotted([slot='action-button']) {
    margin-top: auto;
}
::slotted([slot='details']) {
    .reset-mp();
    color: v-bind(textColor);
}
</style>
