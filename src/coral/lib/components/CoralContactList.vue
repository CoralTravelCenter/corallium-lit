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
    <div class="list-container">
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
}

.coral-contact-list {
    display: grid;
    //grid-template-columns: repeat(2, 1fr);
    gap: @padding-l-g;
    .responsive-container-prop(grid-template-columns, 1fr, 1fr, repeat(2, 1fr), repeat(2, 1fr), repeat(2, 1fr));
}

</style>