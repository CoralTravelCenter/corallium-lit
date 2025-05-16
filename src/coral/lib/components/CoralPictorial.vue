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
    <div class="coral-pictorial" :class="{ [trait]: trait }">
        <div class="layer visual">
            <slot name="visual"></slot>
        </div>
        <div class="layer textual">
            <div class="info-actions">
                <slot name="heading" v-if="slotted.heading"></slot>
                <slot name="body" v-if="slotted.body"></slot>
                <slot name="actions" v-if="slotted.actions"></slot>
            </div>
        </div>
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
.container {
    container-type: inline-size;
}
.coral-pictorial {
    &.plain {
        display: flex;
        .responsive-container-prop(flex-direction, column, column, row, row, row);
        >* {
            flex: 1;
        }
    }
    &.vivid {
        .grid-stack();
    }

    .layer.visual {
        position: relative;
    }

    .info-actions {
        display: flex;
        flex-direction: column;
        gap: 1.5em;
        padding: 1.5em;
    }

}

::slotted([slot='heading']) {
    .reset-mp();
    .responsive-container-mixin({.heading-5}, {.heading-4}, {.heading-3}, {.heading-2}, {.heading-2});
}
::slotted([slot='body']) {
    .reset-mp();
    .body-text();
}

</style>