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
import { border_radius_button } from "../../styling/figma-vars";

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

const presets:Record<string, any> = {
    left: { icon: 'ui--chevronleft--solid' },
    right: { icon: 'ui--chevronright--solid' },
    up: { icon: 'ui--chevronup--solid' },
    down: { icon : 'ui--chevrondown--solid' }
}

const borderRadius = computed(() => {
    return { pill: '50%', rounded: border_radius_button }[props.shape];
});

</script>

<template>
<button>
    <coral-icon :theme="theme"
                :icon="icon || (preset && presets[preset].icon)"
                icon-size="24px" symbol-size="32px"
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
    background-color: @color-arrow-bg-light--light;
    box-shadow: @shade;
    border: 0;
    border-radius: v-bind(borderRadius);
    cursor: pointer;
}

</style>