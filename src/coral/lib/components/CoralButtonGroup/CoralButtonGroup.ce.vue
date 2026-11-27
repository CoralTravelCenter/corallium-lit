<script setup lang="ts">

import { onScopeDispose, useHost, watchEffect } from "vue";
import { useCommonTheme } from "../../../../common/useful.ts";
import type { ButtonSize, ButtonTrait } from "../../../../common/types.ts";
import { type Shaped, shapedDefaults, type Themed, themedDefaults } from "../../../../common/component-props.ts";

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

const owned = new Map<Element, Map<string, string>>();
const observer = new MutationObserver(records => inheritProps(records));
function inheritProps(records: MutationRecord[] = []) {
    for (const { target, attributeName } of [...records, ...observer.takeRecords()]) {
        if (attributeName) owned.get(target as Element)?.delete(attributeName);
    }
    observer.disconnect();
    const buttons = Array.from(host?.querySelectorAll('coral-button') ?? [])
        .filter(button => button.closest('coral-button-group') === host);
    const active = new Set(buttons);
    for (const [button, attributes] of owned) {
        if (active.has(button)) continue;
        for (const [name, value] of attributes) {
            if (button.getAttribute(name) === value) button.removeAttribute(name);
        }
        owned.delete(button);
    }
    for (const button of buttons) {
        let attributes = owned.get(button);
        if (!attributes) owned.set(button, attributes = new Map());
        const defaults = {
            trait: button.hasAttribute('primary') ? props.primaryTrait ?? props.trait : props.trait,
            shape: props.shape,
            size: props.size
        };
        for (const [name, value] of Object.entries(defaults)) {
            if (!attributes.has(name) && button.hasAttribute(name)) continue;
            if (value == null) {
                button.removeAttribute(name);
                attributes.delete(name);
            } else {
                if (button.getAttribute(name) !== value) button.setAttribute(name, value);
                attributes.set(name, value);
            }
        }
    }
    if (host) observer.observe(host, {
        childList: true, subtree: true, attributes: true,
        attributeFilter: ['primary', 'trait', 'shape', 'size']
    });
}

watchEffect(() => inheritProps());
onScopeDispose(() => {
    for (const { target, attributeName } of observer.takeRecords()) {
        if (attributeName) owned.get(target as Element)?.delete(attributeName);
    }
    observer.disconnect();
    for (const [button, attributes] of owned) {
        for (const [name, value] of attributes) {
            if (button.getAttribute(name) === value) button.removeAttribute(name);
        }
    }
});

</script>

<template>
<div class="coral-button-group" part="base group">
    <slot></slot>
</div>
</template>

<style lang="less" src="./CoralButtonGroup.less"></style>
