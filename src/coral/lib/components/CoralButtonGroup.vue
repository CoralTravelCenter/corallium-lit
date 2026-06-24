<script setup lang="ts">

import { onMounted, onUpdated, useHost, watchEffect } from "vue";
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

const theme = useCommonTheme(props);

function inheritProps() {
    const $host = useHost();
    if ($host) {
        let buttons = $host.querySelectorAll('coral-button');
        for (const button of buttons) {
            applyNamedAttribute(button, 'trait', props.trait!);
            applyNamedAttribute(button, 'shape', props.shape!);
            applyNamedAttribute(button, 'size', props.size!);
        }
        buttons = $host.querySelectorAll('coral-button[primary]');
        for (const button of buttons) {
            applyNamedAttribute(button, 'trait', props.primaryTrait!);
        }
    }
}

watchEffect(inheritProps);

onMounted(() => {
    inheritProps();
});

onUpdated(() => {
    inheritProps();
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
