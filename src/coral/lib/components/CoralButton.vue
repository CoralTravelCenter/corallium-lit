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
    <slot>[Missing &quot;action&quot; element <strong>&lt;button&gt;</strong> or <strong>&lt;a&gt;</strong>]</slot>
</template>

<style lang="less">
    :host {
        display: contents;
    }
</style>