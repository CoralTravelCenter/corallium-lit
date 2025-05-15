<script setup lang="ts">

import { type ComputedRef, inject, provide } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { useCommonTheme, useSlottedContent } from "../../../common/useful.ts";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    },
    trait: String
});

let theme: ComputedRef<string> | null = inject(commonThemeKey, null);
if (!theme) {
    theme = useCommonTheme(props);
    provide(commonThemeKey, theme);
}

const slotted = useSlottedContent();

</script>

<template>
<div class="container">
    <div class="coral-pictorial">
        <div class="visual"></div>
        <div class="textual">
            <slot name="heading" v-if="slotted.heading"></slot>
            <slot name="body" v-if="slotted.body"></slot>
            <slot name="actions" v-if="slotted.actions"></slot>
        </div>
    </div>
</div>
</template>

<style lang="less">
:host {
    display: contents;
}
.container {
    container-type: inline-size;
}
</style>