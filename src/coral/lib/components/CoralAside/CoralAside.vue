<script setup lang="ts">
import { onBeforeUnmount, shallowRef, useTemplateRef } from 'vue';
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useBodyHost, useCommonTheme, useHostElement, useSlottedContent } from '../../../../common/useful.ts';

interface Props extends Themed { label?: string; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults, label: 'Предложение' });
useBodyHost();
const theme = useCommonTheme(props, true);
const host = useHostElement();
const slotted = useSlottedContent();
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const opened = shallowRef(false);
const keyboardInput = shallowRef(false);
let closeTimer: ReturnType<typeof setTimeout> | undefined;

function clearCloseTimer() { clearTimeout(closeTimer); closeTimer = undefined; }
function open(event: MouseEvent) {
    if (event.type === 'mouseenter' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    keyboardInput.value = event.type === 'click' && event.detail === 0;
    clearCloseTimer();
    opened.value = true;
}
function close() { clearCloseTimer(); opened.value = false; }
function scheduleClose() {
    clearCloseTimer();
    closeTimer = setTimeout(() => {
        if (!host.value?.matches(':focus-within')) close();
    }, 100);
}
function onFocusOut(event: FocusEvent) {
    const target = event.relatedTarget;
    if (target instanceof Node && (host.value?.contains(target) || host.value?.shadowRoot?.contains(target))) return;
    close();
}
function closeAndFocus() { close(); trigger.value?.focus(); }
onBeforeUnmount(clearCloseTimer);
</script>

<template>
    <div class="aside" :class="{ dark: theme === 'dark', 'motion-instant': keyboardInput }" @keydown.capture="keyboardInput = true" @pointerdown.capture="keyboardInput = false" @keydown.esc.stop.prevent="closeAndFocus" @focusout="onFocusOut">
        <button ref="trigger" type="button" class="trigger" part="trigger" :aria-label="label" :aria-expanded="opened"
                aria-controls="panel" @click="open" @mouseenter="open" @mouseleave="scheduleClose">
            <slot name="trigger">Предложение</slot>
        </button>
        <aside id="panel" class="panel" :class="{ closed: !opened }" part="container" :aria-label="label"
               :aria-hidden="!opened" :inert="!opened" @mouseenter="open" @mouseleave="scheduleClose">
            <button type="button" class="close" part="close" aria-label="Закрыть" @click="closeAndFocus">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M14.6666 1.3335L1.33331 14.6668M1.33329 1.3335L14.6666 14.6668" stroke="currentColor"/>
                </svg>
            </button>
            <div class="visual" part="visual">
                <slot name="visual"></slot>
                <slot name="erid" part="erid"></slot>
            </div>
            <div class="content" part="content">
                <slot name="headline"></slot>
                <slot name="subline"></slot>
                <div v-if="slotted.action" class="action" part="action"><slot name="action"></slot></div>
            </div>
        </aside>
    </div>
</template>

<style lang="less" src="./CoralAside.less"></style>
