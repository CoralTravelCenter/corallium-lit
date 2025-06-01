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
    color_arrow_active__dark,
    color_arrow_active__light,
    color_arrow_bg_light__dark,
    color_arrow_bg_light__light,
    color_arrow_disabled__dark,
    color_arrow_disabled__light,
    color_arrow_hover__dark,
    color_arrow_hover__light
} from "../../styling/figma-vars";
import { get } from "@vueuse/core";

interface Props extends Themed, Shaped, Disabled {
    preset?: string;
    icon?: string;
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
const iconColor = computed(() => {
    return get(isDarkTheme) ? color_arrow_active__dark : color_arrow_active__light;
});
const iconColorHover = computed(() => {
    return get(isDarkTheme) ? color_arrow_hover__dark : color_arrow_hover__light;
});
const iconColorDisabled = computed(() => {
    return get(isDarkTheme) ? color_arrow_disabled__dark : color_arrow_disabled__light;
});
const disabledBoxShadow = computed(() => {
    return get(isDarkTheme) ? `inset 0 0 0 1px ${ color_arrow_disabled__dark }` : `inset 0 0 0 1px ${ color_arrow_disabled__light }`;
});

const presets:Record<string, any> = {
    left: { icon: 'ui--chevronleft--solid' },
    right: { icon: 'ui--chevronright--solid' },
    up: { icon: 'ui--chevronup--solid' },
    down: { icon : 'ui--chevrondown--solid' }
}

const borderRadius = computed(() => {
    return { pill: '50%', rounded: border_radius_button }[props.shape];
});

// TODO: fix bogus display on Safari

</script>

<template>
<button :disabled="disabled">
    <coral-icon :theme="theme"
                :icon="icon || (preset && presets[preset].icon)"
                icon-size="32px" symbol-size="32px"
                back-color="transparent"></coral-icon>
</button>
</template>

<style lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";

:host {
    display: contents;
}

@shade: 0 10px 20px fade(black, 10%);

button {
    display: inline-grid;
    place-content: center;
    width: 40px;
    height: 40px;
    background-color: v-bind(bgColor);
    box-shadow: @shade;
    border: 0;
    border-radius: v-bind(borderRadius);
    cursor: pointer;
    &[disabled] {
        pointer-events: none;
        box-shadow: v-bind(disabledBoxShadow);
        background-color: transparent;
        coral-icon {
            color: v-bind(iconColorDisabled);
        }
    }
    &:hover {
        coral-icon {
            color: v-bind(iconColorHover);
        }
    }
    coral-icon {
        color: v-bind(iconColor);
    }
}

</style>