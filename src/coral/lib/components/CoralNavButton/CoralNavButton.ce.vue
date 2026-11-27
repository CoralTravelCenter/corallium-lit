<script setup lang="ts">
import { useCommonTheme } from "../../../../common/useful.ts";
import {
    type Disabled, disabledDefaults,
    type Shaped,
    shapedDefaults,
    type Themed,
    themedDefaults
} from "../../../../common/component-props.ts";
import { computed } from "vue";
import {
    border_radius_button,
    color_arrow_bg_light__dark,
    color_arrow_bg_light__light
} from "../../../styling/figma-vars";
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
    return props.icon || (props.preset && presets[props.preset]?.icon);
});

const accessibleLabel = computed(() => {
    return props.label || (props.preset && presets[props.preset]?.label) || 'Навигация';
});

</script>

<template>
<button type="button" :disabled="disabled" :aria-label="accessibleLabel"
        v-bind="$attrs" :part="['button', $attrs.part].filter(Boolean).join(' ')">
    <coral-icon v-if="iconName" :theme="theme"
                part="icon"
                aria-hidden="true"
                :icon="iconName"
                icon-size="20px" symbol-size="20px"
                fore-color="currentColor"
                back-color="transparent"></coral-icon>
</button>
</template>

<style lang="less" src="./CoralNavButton.less"></style>

<style lang="less">
:host {
    --coral-nav-button-bg-color: v-bind(bgColor);
    --coral-nav-button-border-radius: v-bind(borderRadius);
}
</style>
