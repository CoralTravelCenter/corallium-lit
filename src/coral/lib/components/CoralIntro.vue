<script setup lang="ts">
import { type ComputedRef, inject, provide } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { useCommonTheme, useSlottedContent } from "../../../common/useful.ts";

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
}
::slotted([slot='body']) {
    .reset-mp();
}

</style>