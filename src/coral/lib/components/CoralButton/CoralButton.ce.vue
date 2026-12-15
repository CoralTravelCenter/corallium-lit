<script setup lang="ts">
import { useDefaultAttributes } from "../../../../common/useDefaultAttributes.ts";

import { computed, onScopeDispose, ref, useTemplateRef, watch, watchEffect } from "vue";
import { useCommonTheme, useHostElement } from "../../../../common/useful.ts";
import { get, useEventListener } from "@vueuse/core";

import IconSvgFilter from "../IconSvgFilter/IconSvgFilter.vue";
import { groupThemeFor, groupThemeSources } from "./buttonGroupTheme.ts";
import {
    type Disabled, disabledDefaults,
    type Shaped,
    type Themed,
    themedDefaults
} from "../../../../common/component-props.ts";
import { validButtonSizes, validLayoutKeys, type ButtonTrait, type ResponsiveButtonSize } from "../../../../common/types.ts";

defineOptions({ inheritAttrs: false });

interface Props extends Themed, Shaped, Disabled {
    trait?: ButtonTrait;
    size?: ResponsiveButtonSize;
    iconPrefix?: string;
    iconSuffix?: string;
    primary?: boolean
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    ...disabledDefaults,
    primary: false
});

const $host = useHostElement();
watchEffect(() => {
    const host = $host.value;
    if (!host) return;
    const sizes = typeof props.size === 'string' ? props.size.trim().split(/\s*\/\s*/) : [];
    const allowed: readonly string[] = validButtonSizes;
    if (!sizes.length || sizes.length > validLayoutKeys.length || !sizes.every(size => allowed.includes(size))) {
        host.removeAttribute('data-coral-sizes');
        return;
    }
    // Later media queries override earlier ones, so the last size carries forward.
    host.dataset.coralSizes = sizes.map((size, index) => `${index + 1}-${size}`).join(' ');
});

const theme = useCommonTheme(props, inherited => {
    const host = get($host);
    const groupTheme = host && groupThemeFor(host).value;
    if (groupTheme) return get(groupTheme);
    // Vue may retain the previous group's injection when a button moves.
    if (inherited && typeof inherited !== 'string' && groupThemeSources.has(inherited)) return null;
    return get(inherited);
});

const $slot = useTemplateRef<HTMLSlotElement>('slot');
const slotVersion = ref(0);
const $action = computed(() => {
    get(slotVersion);
    return get($slot)?.assignedElements().find(el => el.matches('button, a')) as HTMLElement | undefined;
});
const iconFilterUniqueUrl = ref('none');
const previousAction = ref<HTMLElement>();
const addedActionParts = new WeakSet<HTMLElement>();

function setPartToken(el: HTMLElement, token: string, enabled: boolean) {
    const parts = new Set((el.getAttribute('part') ?? '').split(/\s+/).filter(Boolean));
    enabled ? parts.add(token) : parts.delete(token);
    parts.size ? el.setAttribute('part', [...parts].join(' ')) : el.removeAttribute('part');
}

function exposeActionPart(actionEl: HTMLElement | undefined) {
    const previous = get(previousAction);
    if (previous && previous !== actionEl) {
        if (addedActionParts.has(previous)) setPartToken(previous, 'action', false);
        addedActionParts.delete(previous);
    }

    if (actionEl && !(actionEl.getAttribute('part') ?? '').split(/\s+/).includes('action')) {
        addedActionParts.add(actionEl);
        setPartToken(actionEl, 'action', true);
    }

    previousAction.value = actionEl;
}

onScopeDispose(() => exposeActionPart(undefined));

const syncActionDefaults = useDefaultAttributes();
watchEffect(() => {
    const element = get($action);
    syncActionDefaults(element ? [{
        element, attributes: { disabled: props.disabled ? '' : null }
    }] : []);
});

watch([$action, () => props.disabled], ([element, disabled], _, onCleanup) => {
    if (!(element instanceof HTMLAnchorElement) || !disabled) return;

    const anchor = element;
    const disabledAttributes = new Map([['aria-disabled', 'true'], ['tabindex', '-1']]);
    const original = new Map([...disabledAttributes.keys()].map(name => [name, element.getAttribute(name)]));

    function rememberChanges(records: MutationRecord[]) {
        for (const { attributeName } of records) {
            if (attributeName) original.set(attributeName, anchor.getAttribute(attributeName));
        }
    }

    function applyDisabledAttributes() {
        for (const [name, value] of disabledAttributes) {
            if (anchor.getAttribute(name) !== value) anchor.setAttribute(name, value);
        }
    }

    applyDisabledAttributes();
    const observer = new MutationObserver(records => {
        rememberChanges(records);
        applyDisabledAttributes();
        observer.takeRecords();
    });
    observer.observe(element, { attributes: true, attributeFilter: [...disabledAttributes.keys()] });

    onCleanup(() => {
        rememberChanges(observer.takeRecords());
        observer.disconnect();
        for (const [name, value] of original) {
            if (value === null) element.removeAttribute(name);
            else element.setAttribute(name, value);
        }
    });
}, { immediate: true });

function preventDisabledAnchorAction(event: Event) {
    const actionEl = get($action);
    if (!(actionEl instanceof HTMLAnchorElement)
        || !(props.disabled || actionEl.hasAttribute('disabled') || actionEl.getAttribute('aria-disabled') === 'true')
        || !event.composedPath().includes(actionEl)) {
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
});

useEventListener($host, ['click', 'auxclick'], preventDisabledAnchorAction, { capture: true });

</script>

<template>
    <IconSvgFilter v-if="$host && $action && (iconPrefix || iconSuffix)" @update:filter-id="id => iconFilterUniqueUrl = `url(#${ id })`" :host="$host" :target="$action"/>
    <slot ref="slot" @slotchange="handleSlotChange">[Missing &quot;action&quot; element <strong>&lt;button&gt;</strong> or <strong>&lt;a&gt;</strong>]</slot>
</template>

<style lang="less" src="./styles/index.less"></style>

<style lang="less">
:host {
    --coral-button-icon-filter-unique-url: v-bind(iconFilterUniqueUrl);
}
</style>
