<script setup lang="ts">

import { computed, type ComputedRef, ref, useTemplateRef } from "vue";
import { useCommonTheme, useContainerLayout, useOptionalAttrOf, useSlottedContent } from "../../../common/useful.ts";
import IconSvgFilter from "./IconSvgFilter.vue";
import { get } from "@vueuse/core";
import { layoutBreakpoints, validToneAttributes } from "../../../common/types.ts";
import { type Themed, themedDefaults } from "../../../common/component-props.ts";

interface Props extends Themed {

}

const props = withDefaults(defineProps<Props>(), { ...themedDefaults });

const theme = useCommonTheme(props);

const $el = useTemplateRef('el');

const $landmark = useTemplateRef('landmark');
const iconFilterUniqueUrl = ref('none');

const slotted: ComputedRef = useSlottedContent();

const activeLayout: ComputedRef = useContainerLayout($el);

const suitableVisualSlot = computed(() => {
    const slottedContent = get(slotted);
    const layout_keys = Object.keys(layoutBreakpoints);
    const layouts2check = layout_keys.slice(layout_keys.indexOf(get(activeLayout)));
    const suitable_layout = layouts2check.find(layout_key => !!slottedContent[`visual-${layout_key}-${get(theme)}`]);
    return `visual-${suitable_layout}-${get(theme)}`;
});

const $visualSlot = useTemplateRef('visual-slot');
const $visualAssigned = computed(() => {
    return (get($visualSlot) as HTMLSlotElement)?.assignedElements().at(0);
});
const visualTone = useOptionalAttrOf($visualAssigned, validToneAttributes, 'light');
const wordingTone = computed(() => {
    return {
        default: 'dark',
        light: 'dark',
        dark: 'light'
    }[get(visualTone) ?? 'default'] ?? 'dark';
});

</script>

<template>
<div ref="el" class="coral-main-banner" part="root base" role="region" aria-label="Главный баннер">
    <div class="stack" part="stack">
        <div class="layer visual" part="visual">
            <component is="slot" ref="visual-slot" :key="suitableVisualSlot" :name="suitableVisualSlot"/>
        </div>
        <div class="layer geotag" part="geotag" v-if="slotted.geotag">
            <Teleport to="body" :disabled="!$landmark">
                <IconSvgFilter v-if="$landmark" @update:filter-id="id => iconFilterUniqueUrl = `url(#${ id })`" :host="$landmark!" :target="$landmark!"/>
            </Teleport>
            <Teleport :to="$landmark" :disabled="!$landmark">
                <IconSvgFilter v-if="$landmark" @update:filter-id="id => iconFilterUniqueUrl = `url(#${ id })`" :host="$landmark!" :target="$landmark!"/>
            </Teleport>
            <div class="landmark" part="landmark" ref="landmark" icon-prefix="ui--map--solid" aria-label="Геометка">
                <slot name="geotag"></slot>
            </div>
        </div>
        <div class="layer info" part="info">
            <div class="wording" part="wording" :class="wordingTone">
                <slot name="preface" v-if="slotted.preface"></slot>
                <slot name="line" v-if="slotted.line"></slot>
                <slot name="subline" v-if="slotted.subline"></slot>
            </div>
            <slot name="actions" part="actions" v-if="slotted.actions"></slot>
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
.coral-main-banner {
    //contain: strict;
    container-type: inline-size;
    .stack {
        .grid-stack();
        .responsive-container-prop(aspect-ratio, 396/520, 608/320, 864/380, 1120/420, 1370/520);
        border-radius: @border-radius-m-d;
        overflow: hidden;
        //display: grid;
        //grid-template: 1fr / 1fr;
        > .layer {
            //grid-area: 1 / 1 / -1 / -1;
            &.visual {
                //background: #def;
                // -------------------
                position: relative;
                z-index: -1;
            }
            &.geotag {
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
                .responsive-container-prop(padding, @padding-l-g, @padding-m-d, @padding-m-d, @padding-m-d, @padding-m-d);
                .responsive-container-prop(align-items, flex-start, flex-end, flex-end, flex-end, flex-end);
                .responsive-container-prop(font-size, 12px, 12px, 12px, 16px, 16px);
                .landmark {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 10px;
                    background: fade(white, 80%);
                    color: @color-text-alt--light;
                    border-radius: @border-radius-button;
                    &:before {
                        content: '';
                        width: 24px;
                        height: 24px;
                        background: var(--icon-prefix-url) center / cover no-repeat;
                        filter: v-bind(iconFilterUniqueUrl);
                    }
                }
            }
            &.info {
                .responsive-container-prop(padding, @padding-l-g, 0 @padding-x-l, 0 @padding-x-x-x-x-l, 0 @padding-x-x-x-x-l, 0 @padding-x-x-x-x-l);
                .responsive-container-prop(gap, @padding-m-d, @padding-l-g, @padding-l-g, @padding-l-g, @padding-l-g);
                .responsive-container-prop(justify-content, flex-start, center, center, center, center);
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                .wording {
                    display: flex;
                    gap: @padding-s-m;
                    flex-flow: column nowrap;
                    color: @color-text-light--dark;
                    transition: color .4s;
                    &.dark {
                        color: @color-text-dark--light;
                    }
                }
            }
        }
    }
}

::slotted([slot='preface']) {
    .reset-mp();
    .responsive-container-mixin({.kv-placeholder-m}, {.kv-placeholder-m}, {.kv-placeholder-m}, {.kv-placeholder-m}, {.kv-placeholder-l});
}
::slotted([slot='line']) {
    .reset-mp();
    .responsive-container-mixin({.kv-line-s}, {.kv-line-s}, {.kv-line-m}, {.kv-line-m}, {.kv-line-l});
}
::slotted([slot='subline']) {
    .reset-mp();
    .responsive-container-mixin({.kv-subline-m}, {.kv-subline-m}, {.kv-subline-m}, {.kv-subline-m}, {.kv-subline-l});
}

::slotted([slot^=visual-]) {
    display: block;
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

</style>
