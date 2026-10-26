<script setup lang="ts">

import { computed, ref, useTemplateRef, watchEffect } from "vue";
import { useCommonTheme, useHostElement } from "../../../common/useful.ts";
import { get, useEventListener } from "@vueuse/core";

import IconSvgFilter from "./IconSvgFilter.vue";
import {
    type Disabled, disabledDefaults,
    type Shaped,
    shapedDefaults,
    type Themed,
    themedDefaults
} from "../../../common/component-props.ts";
import type { ButtonSize, ButtonTrait } from "../../../common/types.ts";

defineOptions({ inheritAttrs: false });

interface Props extends Themed, Shaped, Disabled {
    trait?: ButtonTrait;
    size?: ButtonSize;
    iconPrefix?: string;
    iconSuffix?: string;
    primary?: boolean
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    ...shapedDefaults,
    ...disabledDefaults,
    primary: false
});

const theme = useCommonTheme(props);

const $host = useHostElement();
const $slot = useTemplateRef<HTMLSlotElement>('slot');
const slotVersion = ref(0);
const $action = computed(() => {
    get(slotVersion);
    return get($slot)?.assignedElements().find(el => el.matches('button, a')) as HTMLElement | undefined;
});
const iconFilterUniqueUrl = ref('none');
const previousAction = ref<HTMLElement>();
const originalPartValues = new WeakMap<HTMLElement, string | null>();

function setPartToken(el: HTMLElement, token: string, enabled: boolean) {
    const parts = new Set((el.getAttribute('part') ?? '').split(/\s+/).filter(Boolean));
    enabled ? parts.add(token) : parts.delete(token);
    parts.size ? el.setAttribute('part', [...parts].join(' ')) : el.removeAttribute('part');
}

function exposeActionPart(actionEl: HTMLElement | undefined) {
    const previous = get(previousAction);
    if (previous && previous !== actionEl) {
        const originalPart = originalPartValues.get(previous);
        originalPart === null ? previous.removeAttribute('part') : previous.setAttribute('part', originalPart!);
        originalPartValues.delete(previous);
    }

    if (actionEl && !originalPartValues.has(actionEl)) {
        originalPartValues.set(actionEl, actionEl.getAttribute('part'));
        setPartToken(actionEl, 'action', true);
    }

    previousAction.value = actionEl;
}

function syncDisabledState(actionEl: HTMLElement | undefined) {
    if (actionEl instanceof HTMLButtonElement) {
        props.disabled ? actionEl.setAttribute('disabled', '') : actionEl.removeAttribute('disabled');
        actionEl.removeAttribute('aria-disabled');
        actionEl.removeAttribute('data-coral-original-tabindex');
        return;
    }

    if (actionEl instanceof HTMLAnchorElement) {
        if (props.disabled) {
            if (actionEl.hasAttribute('tabindex') && !actionEl.hasAttribute('data-coral-original-tabindex')) {
                actionEl.setAttribute('data-coral-original-tabindex', actionEl.getAttribute('tabindex')!);
            }
            actionEl.setAttribute('disabled', '');
            actionEl.setAttribute('aria-disabled', 'true');
            actionEl.setAttribute('tabindex', '-1');
        } else {
            actionEl.removeAttribute('disabled');
            actionEl.removeAttribute('aria-disabled');
            const originalTabindex = actionEl.getAttribute('data-coral-original-tabindex');
            originalTabindex === null ? actionEl.removeAttribute('tabindex') : actionEl.setAttribute('tabindex', originalTabindex);
            actionEl.removeAttribute('data-coral-original-tabindex');
        }
    }
}

function preventDisabledAnchorAction(event: Event) {
    const actionEl = get($action);
    if (!props.disabled || !(actionEl instanceof HTMLAnchorElement) || !event.composedPath().includes(actionEl)) {
        return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
}

function handleSlotChange() {
    slotVersion.value += 1;
}

watchEffect(() => {
    $host.value && $host.value.classList.toggle('dark', get(theme) === 'dark');
    exposeActionPart(get($action));
    syncDisabledState(get($action));
});

useEventListener($host, 'click', preventDisabledAnchorAction, { capture: true });

</script>

<template>
    <Teleport to="body" :disabled="!$host">
        <IconSvgFilter v-if="$host && $action && (iconPrefix || iconSuffix)" @update:filter-id="id => iconFilterUniqueUrl = `url(#${ id })`" :host="$host" :target="$action"/>
    </Teleport>
    <Teleport :to="$host" :disabled="!$host">
        <IconSvgFilter v-if="$host && $action && (iconPrefix || iconSuffix)" @update:filter-id="id => iconFilterUniqueUrl = `url(#${ id })`" :host="$host" :target="$action"/>
    </Teleport>
    <slot ref="slot" @slotchange="handleSlotChange">[Missing &quot;action&quot; element <strong>&lt;button&gt;</strong> or <strong>&lt;a&gt;</strong>]</slot>
</template>

<style lang="less">
@import "../../styling/figma-vars";
:host {
    display: contents;
    --spacing: @padding-x-s;
    --text-decoration: none;
}

:host([shape='pill']), :host([shape='']), :host(:not([shape])) {
    --roundness: 25px;
}
:host([shape='rounded']) {
    --roundness: @border-radius-s-m;
}

:host([size='large']), :host([size='']), :host(:not([size])) {
    --font-size: @font-size-btn;
    --height: 48px;
    --padding: @padding-m-d;
    --icon-size: @padding-l-g;
}
:host([size='medium']) {
    --font-size: @font-size-label;
    --height: 40px;
    --padding: @padding-m-d;
    --icon-size: @padding-base;
}
:host([size='small']) {
    --font-size: @font-size-label;
    --height: 32px;
    --padding: @padding-base;
    --icon-size: @padding-base;
}

:host([trait='vivid']), :host([trait='']), :host(:not([trait])) {
    --bg: @color-btn-bg-default--light;
    --bg-hover: @color-btn-bg-hover--light;
    --bg-focus: @color-btn-bg-focused--light;
    --bg-active: @color-btn-bg-pressed--light;
    --bg-disabled: @color-btn-bg-disabled--light;
    --color: @color-btn-text-light--light;
    --color-hover: @color-btn-text-light--light;
    --color-focus: @color-btn-text-light--light;
    --color-active: @color-btn-text-light--light;
    --color-disabled: @color-btn-text-disabled--light;
    --border-color: @color-btn-bg-default--light;
    --border-color-hover: @color-btn-bg-default--light;
    --border-color-focus: @color-btn-border-focused--light;
    --border-color-active: @color-btn-bg-pressed--light;
    --border-color-disabled: @color-btn-border-disabled--light;
}
:host(.dark[trait='vivid']), :host(.dark[trait='']), :host(.dark:not([trait])) {
    --bg: @color-btn-bg-default--dark;
    --bg-hover: @color-btn-bg-hover--dark;
    --bg-focus: @color-btn-bg-focused--dark;
    --bg-active: @color-btn-bg-pressed--dark;
    --bg-disabled: @color-btn-bg-disabled--dark;
    --color: @color-btn-text-light--dark;
    --color-hover: @color-btn-text-light--dark;
    --color-focus: @color-btn-text-light--dark;
    --color-active: @color-btn-text-light--dark;
    --color-disabled: @color-btn-text-disabled--dark;
    --border-color: @color-btn-bg-default--dark;
    --border-color-hover: @color-btn-bg-default--dark;
    --border-color-focus: @color-btn-border-focused--dark;
    --border-color-active: @color-btn-bg-pressed--dark;
    --border-color-disabled: @color-btn-border-disabled--dark;
}

:host([trait='pale']) {
    --bg: @color-btn-bg-alt--light;
    --bg-hover: @color-btn-bg-alt--light;
    --bg-focus: @color-btn-bg-alt--light;
    --bg-active: @color-btn-bg-alt--light;
    --bg-disabled: @color-btn-bg-disabled--light;
    --color: @color-btn-text-alt--light;
    --color-hover: @color-btn-bg-hover--light;
    --color-focus: @color-btn-text-ghost-focused--light;
    --color-active: @color-btn-text-ghost-pressed--light;
    --color-disabled: @color-btn-text-disabled--light;
    --border-color: @color-btn-bg-alt--light;
    --border-color-hover: @color-btn-bg-hover--light;
    --border-color-focus: @color-btn-border-focused--light;
    --border-color-active: @color-btn-border-pressed--light;
    --border-color-disabled: @color-btn-border-disabled--light;
}
:host(.dark[trait='pale']) {
    --bg: @color-btn-bg-alt--dark;
    --bg-hover: @color-btn-bg-alt--dark;
    --bg-focus: @color-btn-bg-alt--dark;
    --bg-active: @color-btn-bg-alt--dark;
    --bg-disabled: @color-btn-bg-disabled--dark;
    --color: @color-btn-text-alt--dark;
    --color-hover: @color-btn-bg-hover--dark;
    --color-focus: @color-btn-text-ghost-focused--dark;
    --color-active: @color-btn-text-ghost-pressed--dark;
    --color-disabled: @color-btn-text-disabled--dark;
    --border-color: @color-btn-bg-alt--dark;
    --border-color-hover: @color-btn-bg-hover--dark;
    --border-color-focus: @color-btn-border-focused--dark;
    --border-color-active: @color-btn-border-pressed--dark;
    --border-color-disabled: @color-btn-border-disabled--dark;
}

:host([trait='ghost']) {
    --bg: transparent;
    --bg-hover: transparent;
    --bg-focus: transparent;
    --bg-active: transparent;
    --bg-disabled: transparent;
    --color: @color-text-alt--light;
    --color-hover: @color-btn-bg-hover--light;
    --color-focus: @color-btn-text-ghost-focused--light;
    --color-active: @color-btn-border-focused--light;
    --color-disabled: @color-btn-text-disabled--light;
    --border-color: @color-btn-border-ghost-default--light;
    --border-color-hover: @color-btn-bg-hover--light;
    --border-color-focus: @color-btn-border-focused--light;
    --border-color-active: @color-btn-border-focused--light;
    --border-color-disabled: @color-btn-border-disabled--light;
}
:host(.dark[trait='ghost']) {
    --bg: transparent;
    --bg-hover: transparent;
    --bg-focus: transparent;
    --bg-active: transparent;
    --bg-disabled: transparent;
    --color: @color-text-alt--dark;
    --color-hover: @color-btn-bg-hover--dark;
    --color-focus: @color-btn-text-ghost-focused--dark;
    --color-active: @color-btn-border-focused--dark;
    --color-disabled: @color-btn-text-disabled--dark;
    --border-color: @color-btn-border-ghost-default--dark;
    --border-color-hover: @color-btn-bg-hover--dark;
    --border-color-focus: @color-btn-border-focused--dark;
    --border-color-active: @color-btn-border-focused--dark;
    --border-color-disabled: @color-btn-border-disabled--dark;
}

:host([trait='inline']) {
    --height: unset;
    --padding: 0;
    --bg: transparent;
    --bg-hover: transparent;
    --bg-focus: transparent;
    --bg-active: transparent;
    --bg-disabled: transparent;
    --color: @color-btn-text-clear--light;
    --color-hover: @color-btn-bg-hover--light;
    --color-focus: @color-btn-text-ghost-pressed--light;
    --color-active: @color-tabs-text-dark--light;
    --color-disabled: @color-btn-text-disabled--light;
    --border-color: transparent;
    --border-color-hover: transparent;
    --border-color-focus: transparent;
    --border-color-active: transparent;
    --border-color-disabled: transparent;
    --text-decoration-focus: underline @color-btn-border-clear-focused--light;
}
:host(.dark[trait='inline']) {
    --height: unset;
    --padding: 0;
    --bg: transparent;
    --bg-hover: transparent;
    --bg-focus: transparent;
    --bg-active: transparent;
    --bg-disabled: transparent;
    --color: @color-btn-text-clear--dark;
    --color-hover: @color-btn-bg-hover--dark;
    --color-focus: @color-btn-text-ghost-pressed--dark;
    --color-active: @color-tabs-text-dark--dark;
    --color-disabled: @color-btn-text-disabled--dark;
    --border-color: transparent;
    --border-color-hover: transparent;
    --border-color-focus: transparent;
    --border-color-active: transparent;
    --border-color-disabled: transparent;
    --text-decoration-focus: underline @color-btn-border-clear-focused--dark;
}

::slotted(button), ::slotted(a) {
    display: inline-flex !important;
    justify-content: center !important;
    align-items: center !important;
    gap: var(--spacing) !important;
    box-sizing: border-box !important;
    font-family: inherit !important;
    font-weight: normal !important;
    font-size: var(--font-size) !important;
    line-height: calc(~"1em + 4px") !important;
    text-decoration: var(--text-decoration) !important;
    white-space: nowrap !important;
    background: var(--bg) !important;
    color: var(--color) !important;
    border: 1px solid var(--border-color) !important;
    height: var(--height) !important;
    padding: 0 var(--padding) !important;
    text-underline-offset: 4px !important;
    border-radius: var(--roundness) !important;
    cursor: pointer !important;
    user-select: none !important;
    -webkit-user-select: none !important;
    transition: .25s !important;
    &:before, &:after {
        width: var(--icon-size) !important;
        height: var(--icon-size) !important;
        filter: v-bind(iconFilterUniqueUrl) !important;
    }
    &:before {
        content: var(--icon-prefix-content) !important;
        background: var(--icon-prefix-url) center / cover no-repeat !important;
    }
    &:after {
        content: var(--icon-suffix-content) !important;
        background: var(--icon-suffix-url) center / cover no-repeat !important;
    }
}
::slotted(button:hover), ::slotted(a:hover) {
    background: var(--bg-hover) !important;
    color: var(--color-hover) !important;
    border-color: var(--border-color-hover) !important;
}
::slotted(button:focus-visible), ::slotted(a:focus-visible) {
    outline: 2px solid var(--border-color-focus) !important;
    outline-offset: 2px !important;
    background: var(--bg-focus) !important;
    color: var(--color-focus) !important;
    border-color: var(--border-color-focus) !important;
    text-decoration: var(--text-decoration-focus) !important;
}
::slotted(button:active), ::slotted(a:active) {
    background: var(--bg-active) !important;
    color: var(--color-active) !important;
    border-color: var(--border-color-active) !important;
}
::slotted(button[disabled]), ::slotted(a[disabled]), ::slotted(a[aria-disabled='true']) {
    pointer-events: none!important;
    background: var(--bg-disabled) !important;
    color: var(--color-disabled) !important;
    border-color: var(--border-color-disabled) !important;
}

</style>
