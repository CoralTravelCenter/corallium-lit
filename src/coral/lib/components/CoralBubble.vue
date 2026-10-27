<script setup lang="ts">
import { onMounted, onUnmounted, ref, useHost, watch } from 'vue';
import { useMutationObserver } from '@vueuse/core';
import { type Themed, themedDefaults } from '../../../common/component-props.ts';
import { useCommonTheme } from '../../../common/useful.ts';

interface Props extends Themed {
    redirectTo?: string;
    label?: string;
    teleportTo?: string;
}

const props = withDefaults(defineProps<Props>(), { ...themedDefaults });
const theme = useCommonTheme(props);
const host = useHost();
const mounted = ref(false);
let origin: Comment | undefined;
let target: Element | null = null;

function updateTeleport() {
    if (!host || !origin) return;
    if (!origin.isConnected) {
        // The original owner was removed; do not leave an orphan in the header.
        if (target?.contains(host)) host.remove();
        return;
    }
    // Explicit removal of the bubble must not bring it back.
    if (!host.isConnected && !(target && !target.isConnected && target.contains(host))) return;

    let destination: Element | null = null;
    if (props.teleportTo?.trim()) {
        try {
            destination = host.ownerDocument.querySelector(props.teleportTo);
        } catch {
            // An invalid selector behaves like a missing target.
        }
    }
    if (destination === host || (destination && host.contains(destination))) destination = null;

    if (destination) {
        target = destination;
        if (host.parentNode !== destination) destination.append(host);
    } else {
        target = null;
        if (origin.nextSibling !== host) origin.after(host);
    }
}

useMutationObserver(
    () => mounted.value && props.teleportTo ? host?.ownerDocument.documentElement : null,
    updateTeleport,
    { childList: true, subtree: true, attributes: true }
);
watch(() => props.teleportTo, updateTeleport, { flush: 'post' });
onMounted(() => {
    if (!host) return;
    origin = host.ownerDocument.createComment('coral-bubble origin');
    host.before(origin);
    mounted.value = true;
    updateTeleport();
});
onUnmounted(() => origin?.remove());
</script>

<template>
    <a v-if="redirectTo" class="bubble" :class="{ dark: theme === 'dark' }" part="base trigger"
       :href="redirectTo" target="_blank" rel="noopener noreferrer" :aria-label="label">
        <slot name="icon" part="icon"></slot>
        <slot name="text" part="text"></slot>
    </a>
    <button v-else type="button" class="bubble" :class="{ dark: theme === 'dark' }" part="base trigger" :aria-label="label">
        <slot name="icon" part="icon"></slot>
        <slot name="text" part="text"></slot>
    </button>
</template>

<style lang="less">
@import '../../styling/figma-vars';

:host { display: inline-block; font-size: @font-size-body; line-height: @font-line-height-body; }
.bubble {
    --text: @color-text-dark--light;
    --border: @color-btn-border-disabled--light;
    display: inline-flex;
    align-items: center;
    gap: @padding-x-s;
    box-sizing: border-box;
    padding: calc(@padding-x-s - 1px) @padding-base calc(@padding-x-s - 1px) @padding-x-s;
    font: inherit;
    text-decoration: none;
    color: var(--text);
    background: transparent;
    border: 1px solid var(--border);
    border-radius: @border-radius-x-x-l;
    cursor: pointer;
    transition: border-color .16s ease;
    &.dark {
        --text: @color-text-dark--dark;
        --border: @color-btn-border-disabled--dark;
    }
    &:hover { border-color: @color-btn-bg-focused--light; }
    &:focus-visible { outline: 2px solid @color-btn-bg-focused--light; outline-offset: 3px; }
}
::slotted([slot='icon']) {
    display: inline-flex;
    flex: 0 0 32px;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    color: @color-text-light--light;
    background: @color-brand-logo-mark-4--light;
    border-radius: 50%;
}
::slotted([slot='text']) {
    margin: 0;
    color: var(--text);
    font-size: @font-size-label;
    font-weight: @font-weight-semibold;
    line-height: 1.1;
    text-align: left;
}
@media (max-width: 993px) {
    .bubble { padding: 0; border: 0; }
    ::slotted([slot='text']) {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }
}
</style>
