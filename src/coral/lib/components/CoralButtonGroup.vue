<script setup lang="ts">

import { useHost, watchEffect } from "vue";
import { useMutationObserver } from "@vueuse/core";
import { applyNamedAttribute, useCommonTheme } from "../../../common/useful.ts";
import type { ButtonSize, ButtonTrait } from "../../../common/types.ts";
import { type Shaped, shapedDefaults, type Themed, themedDefaults } from "../../../common/component-props.ts";

interface Props extends Themed, Shaped {
    trait?: ButtonTrait;
    primaryTrait?: ButtonTrait;
    size?: ButtonSize;
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    ...shapedDefaults
});

useCommonTheme(props);
const host = useHost();

function inheritProps() {
    if (host) {
        let buttons = host.querySelectorAll('coral-button');
        for (const button of buttons) {
            applyNamedAttribute(button, 'trait', props.trait!);
            applyNamedAttribute(button, 'shape', props.shape!);
            applyNamedAttribute(button, 'size', props.size!);
        }
        buttons = host.querySelectorAll('coral-button[primary]');
        for (const button of buttons) {
            applyNamedAttribute(button, 'trait', props.primaryTrait!);
        }
    }
}

watchEffect(inheritProps);
useMutationObserver(host, inheritProps, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['primary']
});

</script>

<template>
<div class="coral-button-group" part="base group">
    <slot></slot>
</div>
</template>

<style lang="less">
:host {
    display: contents;
}
.coral-button-group {
    display: flex;
    flex-wrap: wrap;
    gap: 1em;
    align-items: center;
}
</style>
