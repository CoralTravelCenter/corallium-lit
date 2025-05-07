<script setup lang="ts">

import { type ComputedRef, inject, provide } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { useCommonTheme } from "../../../common/useful.ts";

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

</script>

<template>
<div class="coral-contact">
    <slot name="icon"></slot>
    <div class="info-action">
        <div class="info">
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
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 16px;
    padding: 24px;
    background: @footer-color-header-bg-elevation-level-2--light;
    border-radius: @border-radius-l-g;
    .info-action {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 24px;
    }
}

</style>