<script setup lang="ts">

import { computed, type ComputedRef, inject, provide } from "vue";
import { commonThemeKey } from "../../../common/inject-keys.ts";
import { compute, useCommonTheme, useSlottedContent } from "../../../common/useful.ts";
import { get } from "@vueuse/core";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    },
    trait: String,
    layout: String,
    infoFraction: String
});

let theme: ComputedRef<string> | null = inject(commonThemeKey, null);
if (!theme) {
    theme = useCommonTheme(props);
    provide(commonThemeKey, theme);
}

const slotted = useSlottedContent();

const infoFractionDefault = computed(() => {
    return { plain: '1/2', vivid: '.382' }[(props.trait ?? 'plain')];
});
const infoSectionFraction = computed(() => {
    return compute(props.infoFraction ?? get(infoFractionDefault)!) as number;
});
const infoSectionPercent = computed(() => {
    return `${ get(infoSectionFraction) * 100 }%`;
});

const klass = computed(() => {
    const layout = props.layout ?? 'normal';
    return {
        [props.trait as string]: !!props.trait,
        [layout]: !!layout
    }
});

</script>

<template>
<div class="container">
    <div class="coral-pictorial" :class="klass">
        <div class="layer visual">
            <slot name="visual"></slot>
        </div>
        <div class="layer textual">
            <div class="info-actions">
                <slot name="heading" v-if="slotted.heading"></slot>
                <slot name="body" v-if="slotted.body"></slot>
                <div class="actions-with-cta" v-if="slotted.actions || slotted.cta">
                    <slot name="cta" v-if="slotted.cta"></slot>
                    <slot name="actions" v-if="slotted.actions"></slot>
                </div>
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

    border-radius: @border-radius-m-d;
    overflow: hidden;

    &.plain {
        display: flex;
        &.normal {
            .responsive-container-prop(flex-direction, column, column, row, row, row);
        }
        &.alt {
            .responsive-container-prop(flex-direction, column, column, row-reverse, row-reverse, row-reverse);
        }
        .visual {
            aspect-ratio: 16 / 9;
            flex: 1;
            .responsive-container-prop(max-width, 100%, 100%, unset, unset, unset);
        }
        .textual {
            .grid-stack();
            flex-basis: v-bind(infoSectionPercent);
        }
        .info-actions {
            box-sizing: border-box;
            background: @footer-color-header-bg-elevation-level-2--light;
        }
    }
    &.vivid {
        .grid-stack();
        &.normal {
            .textual {
                //justify-self: end;
                .responsive-container-prop(justify-self, stretch, stretch, end, end, end);
                .responsive-container-prop(align-self, end, end, unset, unset, unset);
            }
        }
        &.alt {
            .textual {
                //justify-self: start;
                .responsive-container-prop(justify-self, stretch, stretch, start, start, start);
                .responsive-container-prop(align-self, end, end, unset, unset, unset);
            }
        }
        .visual {
            // leave 16/9 for visible visual part (if info part is default 0.382)
            //aspect-ratio: 26 / 9;
            //.responsive-container-prop(aspect-ratio, 3/4, 3/4, 26/9, 26/9, 26/9);
            // this ratio from creative mockup
            //aspect-ratio: 9 / 2;
        }
        .textual {
            z-index: 1;
            padding: @padding-x-s;
            //width: v-bind(infoSectionPercent);
            .responsive-container-prop(width, unset, unset, v-bind(infoSectionPercent), v-bind(infoSectionPercent), v-bind(infoSectionPercent));
            .info-actions {
                box-sizing: border-box;
                height: 100%;
                //background: fade(black, 50%);
                background: fade(@footer-color-header-bg-elevation-level-1--dark, 50%);
                color: white;
                backdrop-filter: blur(32px);
                border-radius: 16px;
            }
        }
    }

    .layer.visual {
        position: relative;
    }

    .info-actions {
        display: flex;
        flex-direction: column;
        gap: 1.5em;
        padding: 1.5em;
        .responsive-container-prop(padding, @padding-base @padding-l-g, @padding-base @padding-l-g, @padding-x-l @padding-x-x-l, @padding-x-l @padding-x-x-l, @padding-x-l @padding-x-x-l);
        .actions-with-cta {
            margin-top: auto;
            display: flex;
            flex-direction: column;
            gap: 1em;
        }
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
::slotted([slot='cta']) {
    .reset-mp();
    .body-text-strong();
}

</style>