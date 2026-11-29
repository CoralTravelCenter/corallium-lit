<script setup lang="ts">

import { computed, type ComputedRef, ref, shallowRef, useTemplateRef, watch } from "vue";
import { useCommonTheme, useContainerLayout, useOptionalAttrOf, useSlottedContent } from "../../../../common/useful.ts";
import IconSvgFilter from "../IconSvgFilter/IconSvgFilter.vue";
import { get } from "@vueuse/core";
import { layoutBreakpoints, validToneAttributes } from "../../../../common/types.ts";
import { type Themed, themedDefaults } from "../../../../common/component-props.ts";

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

const $visualSlot = useTemplateRef<HTMLSlotElement>('visual-slot');
const $visualAssigned = shallowRef<Element>();
function syncVisualAssigned() {
    $visualAssigned.value = $visualSlot.value?.assignedElements().at(0);
}
watch([$visualSlot, suitableVisualSlot], syncVisualAssigned, { flush: 'post' });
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
            <component is="slot" ref="visual-slot" :name="suitableVisualSlot" @slotchange="syncVisualAssigned"/>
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

<style lang="less" src="./CoralMainBanner.less"></style>

<style lang="less">
:host {
    --coral-main-banner-icon-filter-unique-url: v-bind(iconFilterUniqueUrl);
}
</style>
