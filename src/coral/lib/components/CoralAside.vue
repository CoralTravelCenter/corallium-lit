<script setup lang="ts">
import { onBeforeUnmount, shallowRef, useTemplateRef } from 'vue';
import { type Themed, themedDefaults } from '../../../common/component-props.ts';
import { useCommonTheme, useHostElement, useSlottedContent } from '../../../common/useful.ts';

interface Props extends Themed { label?: string; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults, label: 'Предложение' });
const theme = useCommonTheme(props);
const host = useHostElement();
const slotted = useSlottedContent();
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const opened = shallowRef(false);
let closeTimer: ReturnType<typeof setTimeout> | undefined;

function clearCloseTimer() { clearTimeout(closeTimer); closeTimer = undefined; }
function open() { clearCloseTimer(); opened.value = true; }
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
    <div class="aside" :class="{ dark: theme === 'dark' }" @keydown.esc.stop.prevent="closeAndFocus" @focusout="onFocusOut">
        <button ref="trigger" type="button" class="trigger" part="trigger" :aria-label="label" :aria-expanded="opened"
                aria-controls="panel" @click="open" @mouseenter="open" @mouseleave="scheduleClose">
            <slot name="trigger">Предложение</slot>
        </button>
        <aside id="panel" class="panel" :class="{ closed: !opened }" part="container" :aria-label="label"
               :aria-hidden="!opened" :inert="!opened" @mouseenter="open" @mouseleave="scheduleClose">
            <button type="button" class="close" part="close" aria-label="Закрыть" @click="closeAndFocus">×</button>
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

<style lang="less">
@import '../../styling/figma-vars';
:host { display: contents; font-size: @font-size-body; line-height: @font-line-height-body; }
.aside {
    --surface: @color-base-light--light;
    --text: @color-text-dark--light;
    --action: @color-btn-bg-default--light;
    &.dark {
        --surface: @color-base-light--dark;
        --text: @color-text-dark--dark;
        --action: @color-btn-bg-default--dark;
    }
}
.trigger {
    position: fixed;
    z-index: 1000;
    top: 50%;
    left: 0;
    box-sizing: border-box;
    max-width: 80px;
    min-height: 56px;
    padding: @padding-x-s @padding-x-x-s;
    color: @color-text-light--light;
    background: var(--action);
    border: 0;
    border-radius: 0 @border-radius-button @border-radius-button 0;
    font: inherit;
    font-size: 10px;
    line-height: 1.25;
    text-align: center;
    cursor: pointer;
}
.panel {
    position: fixed;
    z-index: 1002;
    top: 50%;
    left: 0;
    box-sizing: border-box;
    width: min(180px, calc(100vw - @padding-x-l));
    max-height: calc(100dvh - @padding-x-l);
    overflow: auto;
    transform: translate3d(0, -50%, 0);
    color: var(--text);
    background: var(--surface);
    border-radius: @border-radius-s-m;
    transition: transform .3s ease, visibility .3s;
    &.closed { transform: translate3d(-100%, -50%, 0); visibility: hidden; pointer-events: none; }
}
.close {
    position: absolute;
    z-index: 1;
    top: @padding-x-x-s;
    right: @padding-x-x-s;
    width: 28px;
    height: 28px;
    padding: 0;
    color: var(--text);
    background: var(--surface);
    border: 0;
    border-radius: @border-radius-button;
    font-size: @font-size-heading-4;
    cursor: pointer;
}
.visual { position: relative; }
.content { display: grid; gap: @padding-x-s; padding: @padding-base; }
::slotted([slot='visual']) { display: block; width: 100%; max-height: 260px; object-fit: cover; clip-path: circle(70% at 50% 35%); }
::slotted([slot='erid']) { position: absolute; top: 10px; left: 0; width: 100%; color: @color-text-light--light; font-size: 8px; text-align: center; }
::slotted([slot='headline']) { margin: 0; color: var(--text); font-size: @font-size-body; font-weight: @font-weight-semibold; line-height: @font-line-height-body; }
::slotted([slot='subline']) { margin: 0 0 @margin-x-s; color: var(--text); font-size: @font-size-body; line-height: @font-line-height-body; }
.action { display: grid; }
@media (prefers-reduced-motion: reduce) { .panel { transition: none; } }
</style>
