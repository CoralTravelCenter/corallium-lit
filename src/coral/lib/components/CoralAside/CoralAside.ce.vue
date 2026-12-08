<script setup lang="ts">
import { useMediaQuery, useTimeoutFn } from '@vueuse/core';
import { shallowRef, useTemplateRef, watchPostEffect } from 'vue';
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useBodyHost, useCommonTheme, useHostElement, useSlottedContent } from '../../../../common/useful.ts';

import { usePageScrollToggle } from '@fluejs/noscroll/vue';
import { layoutBreakpoints } from '../../../../common/types.ts';

interface Props extends Themed { label?: string; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults, label: 'Предложение' });
useBodyHost();
const theme = useCommonTheme(props, true);
const host = useHostElement();
const slotted = useSlottedContent();
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const opened = shallowRef(false);
const compact = useMediaQuery(`(width < ${layoutBreakpoints.note}px)`);
const panel = useTemplateRef<HTMLElement>('panel');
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

function open(event: MouseEvent) {
    if (event.type === 'mouseenter' && (compact.value || !canHover.value)) return;
    keyboardInput.value = event.type === 'click' && event.detail === 0;
    cancelClose();
    opened.value = true;
}
function close() { cancelClose(); opened.value = false; }
function onFocusOut(event: FocusEvent) {
    if (compact.value) return;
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
    <div class="aside" :class="{ dark: theme === 'dark', 'motion-instant': keyboardInput }" @keydown.capture="keyboardInput = true" @pointerdown.capture="keyboardInput = false" @keydown.esc.stop.prevent="closeAndFocus" @focusout="onFocusOut">
        <button ref="trigger" type="button" class="trigger" part="trigger" :aria-label="label" :aria-expanded="opened"
                :aria-haspopup="compact ? 'dialog' : undefined" aria-controls="panel" @click="open" @mouseenter="open" @mouseleave="!compact && scheduleClose()">
            <slot name="trigger">Предложение</slot>
        </button>
        <component :is="compact ? 'dialog' : 'aside'" ref="panel" id="panel" :class="[compact ? 'sheet' : 'panel', { closed: !opened }]" part="container" :aria-label="label"
               @cancel.prevent="closeAndFocus" @click="onPanelClick" :aria-hidden="!opened" :inert="!opened" @mouseenter="open" @mouseleave="!compact && scheduleClose()">
            <button type="button" class="close" part="close" aria-label="Закрыть" @click="closeAndFocus">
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
