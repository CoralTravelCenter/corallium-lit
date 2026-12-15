<script setup lang="ts">
import { useMediaQuery, useResizeObserver, useTimeoutFn } from '@vueuse/core';
import { nextTick, shallowRef, useTemplateRef, watch, watchPostEffect } from 'vue';
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useCommonTheme, useHostElement, useHostPlacement, useSlottedContent } from '../../../../common/useful.ts';

import { usePageScrollToggle } from '@fluejs/noscroll/vue';
import { layoutBreakpoints } from '../../../../common/types.ts';

interface Props extends Themed { label?: string; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults, label: 'Предложение' });
const theme = useCommonTheme(props, true);
const host = useHostElement();
const slotted = useSlottedContent();
const layer = useTemplateRef<HTMLElement>('layer');
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const opened = shallowRef(false);
const compact = useMediaQuery(`(width < ${layoutBreakpoints.note}px)`);
const panel = useTemplateRef<HTMLElement>('panel');
const closeButton = useTemplateRef<HTMLButtonElement>('closeButton');
let modalFocus: HTMLElement | null = null;

function rememberFocus(event: FocusEvent) {
    if (compact.value && event.target instanceof HTMLElement) modalFocus = event.target;
}

useHostPlacement(() => {
    const aside = layer.value;
    if (!aside?.isConnected) return;
    if (aside.showPopover && !aside.matches(':popover-open')) aside.showPopover();
    restoreModal();
});

// A display:none ancestor can hide a modal dialog while the page is still inert.
useResizeObserver(() => opened.value ? trigger.value : null, () => {
    if (opened.value && !trigger.value?.getClientRects().length) close();
});

function restoreModal() {
    const dialog = panel.value;
    if (!opened.value || !compact.value || !(dialog instanceof HTMLDialogElement) || dialog.matches(':modal')) return;
    // Moving an open dialog can leave the open attribute without top-layer membership.
    const target = modalFocus;
    if (dialog.open) dialog.close();
    dialog.showModal();
    if (target?.isConnected && (dialog.contains(target) || host.value?.contains(target))) {
        target.focus({ preventScroll: true });
    }
}

usePageScrollToggle(() => compact.value && opened.value);
watchPostEffect(() => {
    const dialog = panel.value;
    if (!(dialog instanceof HTMLDialogElement)) return;
    if (opened.value && !dialog.open) dialog.showModal();
    else if (!opened.value && dialog.open) dialog.close();
});
const keyboardInput = shallowRef(false);
const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
const { start: scheduleClose, stop: cancelClose } = useTimeoutFn(() => {
    if (!host.value?.matches(':focus-within')) close();
}, 100, { immediate: false });

// Replacing the focused dialog with an aside fires focusout before the new panel mounts.
let replacingPanel = false;
watch(compact, async () => {
    if (!opened.value) return;
    cancelClose();
    const root = host.value?.getRootNode();
    const active = root instanceof ShadowRoot ? root.activeElement : document.activeElement;
    const slottedFocus = active instanceof HTMLElement && active !== host.value && host.value?.contains(active)
        ? active : null;
    const restoreClose = closeButton.value?.matches(':focus');
    replacingPanel = true;
    await nextTick();
    replacingPanel = false;
    if (!opened.value || !panel.value) return;
    if (slottedFocus?.isConnected) slottedFocus.focus({ preventScroll: true });
    else if (restoreClose) closeButton.value?.focus({ preventScroll: true });
});

function open(event: MouseEvent) {
    if (event.type === 'mouseenter' && (compact.value || !canHover.value)) return;
    keyboardInput.value = event.type === 'click' && event.detail === 0;
    cancelClose();
    opened.value = true;
}
function close() { cancelClose(); opened.value = false; modalFocus = null; }
function onFocusOut(event: FocusEvent) {
    if (compact.value || replacingPanel) return;
    const target = event.relatedTarget;
    if (target instanceof Node && (host.value?.contains(target) || host.value?.shadowRoot?.contains(target))) return;
    close();
}
function closeAndFocus() {
    close();
    if (panel.value instanceof HTMLDialogElement) panel.value.close();
    trigger.value?.focus();
}
function onPanelClick(event: MouseEvent) {
    if (!(panel.value instanceof HTMLDialogElement) || event.target !== panel.value) return;
    const { left, right, top, bottom } = panel.value.getBoundingClientRect();
    if (event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom) closeAndFocus();
}
</script>

<template>
    <div ref="layer" popover="manual" class="aside" :class="{ dark: theme === 'dark', 'motion-instant': keyboardInput }" @keydown.capture="keyboardInput = true" @pointerdown.capture="keyboardInput = false" @keydown.esc.stop.prevent="closeAndFocus" @focusout="onFocusOut">
        <button ref="trigger" type="button" class="trigger" part="trigger" :aria-label="label" :aria-expanded="opened"
                :aria-haspopup="compact ? 'dialog' : undefined" aria-controls="panel" @click="open" @mouseenter="open" @mouseleave="!compact && scheduleClose()">
            <slot name="trigger">Предложение</slot>
        </button>
        <component :is="compact ? 'dialog' : 'aside'" ref="panel" id="panel" :class="[compact ? 'sheet' : 'panel', { closed: !opened }]" part="container" :aria-label="label"
               @focusin="rememberFocus" @cancel.prevent="closeAndFocus" @click="onPanelClick" :aria-hidden="!opened" :inert="!opened" @mouseenter="open" @mouseleave="!compact && scheduleClose()">
            <button ref="closeButton" type="button" class="close" part="close" aria-label="Закрыть" @click="closeAndFocus">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M14.6666 1.3335L1.33331 14.6668M1.33329 1.3335L14.6666 14.6668" stroke="currentColor"/>
                </svg>
            </button>
            <div class="panel-content">
                <div class="visual" part="visual">
                    <slot name="visual"></slot>
                    <slot name="erid" part="erid"></slot>
                </div>
                <div class="content" part="content">
                    <slot name="headline"></slot>
                    <slot name="subline"></slot>
                    <div v-if="slotted.action" class="action" part="action"><slot name="action"></slot></div>
                </div>
            </div>
        </component>
    </div>
</template>

<style lang="less" src="./CoralAside.less"></style>
