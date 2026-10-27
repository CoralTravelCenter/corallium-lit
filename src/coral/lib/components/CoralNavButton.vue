<script setup lang="ts">
import { useCommonTheme } from "../../../common/useful.ts";
import {
    type Disabled, disabledDefaults,
    type Shaped,
    shapedDefaults,
    type Themed,
    themedDefaults
} from "../../../common/component-props.ts";
import { computed } from "vue";
import {
    border_radius_button,
    color_arrow_bg_light__dark,
    color_arrow_bg_light__light
} from "../../styling/figma-vars";
import { get } from "@vueuse/core";

type NavButtonPreset = 'left' | 'right' | 'up' | 'down';

defineOptions({ inheritAttrs: false });

interface Props extends Themed, Shaped, Disabled {
    preset?: NavButtonPreset;
    icon?: string;
    label?: string;
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    ...shapedDefaults,
    ...disabledDefaults
});

const theme = useCommonTheme(props);
const isDarkTheme = computed(() => get(theme) === 'dark');

const bgColor = computed(() => {
    return get(isDarkTheme) ? color_arrow_bg_light__dark : color_arrow_bg_light__light;
});

const presets: Record<NavButtonPreset, { icon: string; label: string }> = {
    left: { icon: 'ui--chevronleft--solid', label: 'Предыдущий элемент' },
    right: { icon: 'ui--chevronright--solid', label: 'Следующий элемент' },
    up: { icon: 'ui--chevronup--solid', label: 'Вверх' },
    down: { icon: 'ui--chevrondown--solid', label: 'Вниз' }
}

const borderRadius = computed(() => {
    return { pill: '50%', rounded: border_radius_button }[props.shape];
});

const iconName = computed(() => {
    return props.icon || (props.preset && presets[props.preset].icon);
});

const accessibleLabel = computed(() => {
    return props.label || (props.preset && presets[props.preset].label) || 'Навигация';
});

</script>

<template>
<button type="button" :disabled="disabled" :aria-label="accessibleLabel"
        v-bind="$attrs" :part="['button', $attrs.part].filter(Boolean).join(' ')">
    <coral-icon :theme="theme"
                part="icon"
                aria-hidden="true"
                :icon="iconName"
                icon-size="20px" symbol-size="20px"
                fore-color="currentColor"
                back-color="transparent"></coral-icon>
</button>
</template>

<style lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";

:host {
    display: contents;
}

@shade: 0 10px 20px #0000000d;

button {
    display: inline-grid;
    place-content: center;
    box-sizing: border-box;
    width: 40px;
    height: 40px;
    padding: 0;
    color: #000000;
    background-color: v-bind(bgColor);
    box-shadow: @shade;
    border: 1px solid v-bind(bgColor);
    border-radius: v-bind(borderRadius);
    cursor: pointer;
    transition: border-color .16s ease, color .16s ease;
    &[disabled] {
        pointer-events: none;
        cursor: default;
        opacity: .4;
    }
    &:hover:not(:disabled) {
        border-color: #66d1ff;
        color: #66d1ff;
    }
}

</style>
