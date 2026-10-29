<script setup lang="ts">
import { onBeforeUnmount, shallowRef, useTemplateRef } from 'vue';
import { type Themed, themedDefaults } from '../../../common/component-props.ts';
import { useBodyHost, useCommonTheme, useHostElement, useSlottedContent } from '../../../common/useful.ts';

interface Props extends Themed { label?: string; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults, label: 'Предложение' });
useBodyHost();
const theme = useCommonTheme(props, true);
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

<style lang="less">
@import '../../styling/figma-vars';
:host { display: contents; font-size: @font-size-body; line-height: @font-line-height-body; }
.aside {
    --surface: @color-base-light--light;
    --text: @color-text-dark--light;
    --action: @color-btn-bg-default--light;
    --border: @color-btn-border-disabled--light;
    &.dark {
        --surface: @color-base-light--dark;
        --text: @color-text-dark--dark;
        --action: @color-btn-bg-default--dark;
        --border: @color-btn-border-disabled--dark;
    }
}
.trigger {
    position: fixed;
    z-index: 1000;
    top: 50%;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 64px;
    min-height: 84px;
    padding: @padding-x-s @padding-x-x-s;
    color: @color-text-light--light;
    background: var(--action);
    border: 0;
    border-radius: 0 @border-radius-s-m @border-radius-s-m 0;
    font: inherit;
    font-size: 10px;
    line-height: 1.25;
    overflow-wrap: anywhere;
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
    box-shadow: 0 4px 20px rgb(0 0 0 / 12%);
    transition: transform .24s cubic-bezier(.23, 1, .32, 1), visibility .24s;
    &.closed { transform: translate3d(-100%, -50%, 0); visibility: hidden; pointer-events: none; }
}
.close {
    position: absolute;
    z-index: 1;
    top: @padding-x-x-s;
    right: @padding-x-x-s;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 28px;
    height: 28px;
    padding: 0;
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    cursor: pointer;
    transition: border-color .16s ease, color .16s ease;
    &:hover { border-color: #66d1ff; color: #66d1ff; }
}
.visual { position: relative; }
.trigger:focus-visible, .close:focus-visible { outline: 2px solid var(--action); outline-offset: 2px; }
.content { display: grid; gap: @padding-x-s; padding: @padding-base; }
::slotted([slot='trigger']) { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 100%; }
::slotted([slot='visual']) {
    display: block;
    width: 100%;
    height: 230px;
    object-fit: cover;
    border-radius: 0 0 50% 50% / 0 0 12% 12%;
}
::slotted([slot='erid']) {
    position: absolute;
    top: 8px;
    left: 8px;
    box-sizing: border-box;
    max-width: calc(100% - 48px);
    padding: 2px 3px;
    color: @color-text-light--light;
    background: rgb(0 0 0 / 40%);
    border-radius: 3px;
    font-size: 8px;
    line-height: 10px;
    overflow-wrap: anywhere;
}
::slotted([slot='headline']) { margin: 0; color: var(--text); font-size: 16px; font-weight: @font-weight-semibold; line-height: 20px; }
::slotted([slot='subline']) { margin: 0; color: var(--text); font-size: 14px; line-height: 18px; }
.action { display: grid; }
@media (prefers-reduced-motion: reduce) { .panel { transition: none; } }
</style>
