<script setup lang="ts">

import { get, set, useCssVar } from "@vueuse/core";
import { iconUrlByName, makeGetter, svgFilters, useOptionalAttrOf, useRafMonitor } from "../../../common/useful.ts";
import { computed, getCurrentInstance, onMounted, useHost, watchEffect } from "vue";

const props = defineProps({
    host: HTMLElement,
    target: HTMLElement,
});

const emit = defineEmits(['update:filterId']);

const filterId = `filter-${ svgFilters.count++ }`;

const initials = { initialValue: 'none' };
const icon = useCssVar('--icon-url', props.target, initials);
const iconPrefix = useCssVar('--icon-prefix-url', props.target, initials);
const iconSuffix = useCssVar('--icon-suffix-url', props.target, initials);
const iconContent = useCssVar('--icon-content', props.target, initials);
const iconPrefixContent = useCssVar('--icon-prefix-content', props.target, initials);
const iconSuffixContent = useCssVar('--icon-suffix-content', props.target, initials);

const { trackedValue: targetColor } = useRafMonitor(makeGetter(getComputedStyle(get(props.target) as Element), 'color'));

const colorMatrixValues = computed(() => {
    const [,rgba] = (get(targetColor) ?? 'rgb(0,0,0)').match(/rgba?\((.+?)\)/) as any[];
    let [r, g, b, a = 1.0] = rgba.split(/,\s?/).map((c:string):number => Number(c));
    [r, g, b] = [r, g, b].map(c => (c / 255).toFixed(3));
    return `0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${a} 0`;
});

const my_host = computed(() => props.host);
const iconAttr = useOptionalAttrOf(my_host, 'icon');
const iconPrefixAttr = useOptionalAttrOf(my_host, 'icon-prefix');
const iconSuffixAttr = useOptionalAttrOf(my_host, 'icon-suffix');

watchEffect(() => {
    const icon_prefix = get(iconPrefixAttr);
    set(iconPrefix, iconUrlByName(icon_prefix));
    set(iconPrefixContent, icon_prefix ? "''" : 'none')
});
watchEffect(() => {
    const icon_suffix = get(iconSuffixAttr);
    set(iconSuffix, iconUrlByName(icon_suffix));
    set(iconSuffixContent, icon_suffix ? "''" : 'none')
});

watchEffect(() => {
    const icon_attr = get(iconAttr);
    set(icon, iconUrlByName(icon_attr));
    set(iconContent, icon_attr ? "''" : 'none')
});

onMounted(() => {
    emit('update:filterId', filterId);
    // console.log('=== IconSvgFilter: onMounted: getCurrentInstance: %o', getCurrentInstance()!.appContext.app._container);
});

</script>

<template>
    <svg xmlns='http://www.w3.org/2000/svg' style="display: none">
        <filter :id='filterId' color-interpolation-filters="sRGB">
            <feColorMatrix type='matrix' :values="colorMatrixValues"></feColorMatrix>
        </filter>
    </svg>
</template>
