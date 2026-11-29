<script lang="ts">
const instances = new WeakMap<HTMLElement, { select: (index: number) => void }>();
let nextId = 0;
</script>

<script setup lang="ts">
import { useMutationObserver } from '@vueuse/core';
import { onBeforeUnmount, onMounted, useHost, useTemplateRef } from 'vue';
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useCommonTheme } from '../../../../common/useful.ts';
import { useDefaultAttributes } from '../../../../common/useDefaultAttributes.ts';
import { useHorizontalItemScroll } from '../../../../common/useHorizontalItemScroll.ts';

interface Props extends Themed { label?: string; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults, label: 'Вкладки' });
const theme = useCommonTheme(props);
const host = useHost();
const list = useTemplateRef<HTMLElement>('list');
const scrollToItem = useHorizontalItemScroll();
const syncDefaults = useDefaultAttributes();
interface Tab { button: HTMLElement; action: HTMLButtonElement; panel: HTMLElement; }
interface ManagedAttribute { original: string | null; current: string | null; }

let tabs: Tab[] = [];
let selected: HTMLElement | undefined;
const ids = new WeakMap<Element, string>();
const managed = new Map<Element, Map<string, ManagedAttribute>>();
let disposed = false;

function ensureId(element: Element) {
    if (element.id) return element.id;
    let value = ids.get(element);
    const root = element.getRootNode() as Document | ShadowRoot;
    if (!value || root.getElementById(value)) {
        do {
            value = `coral-tab-${++nextId}`;
        } while (root.getElementById(value));
        ids.set(element, value);
    }
    element.id = value;
    return value;
}

function setAttribute(element: Element, name: string, value: string | null) {
    if (element.getAttribute(name) === value) return;
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
}

function manageAttributes(element: Element, attributes: Record<string, string | null>) {
    let values = managed.get(element);
    if (!values) managed.set(element, values = new Map());
    for (const [name, value] of Object.entries(attributes)) {
        let entry = values.get(name);
        if (!entry) values.set(name, entry = { original: element.getAttribute(name), current: value });
        entry.current = value;
        setAttribute(element, name, value);
    }
}

function releaseRemovedAttributes(current: Set<Element>) {
    for (const [element, values] of managed) {
        if (current.has(element)) continue;
        for (const [name, { original }] of values) setAttribute(element, name, original);
        if (element.id === ids.get(element)) element.removeAttribute('id');
        managed.delete(element);
    }
}

function updateAttributes() {
    releaseRemovedAttributes(new Set(tabs.flatMap(({ action, panel }) => [action, panel])));
    syncDefaults(tabs.map(({ button, panel }) => ({
        element: button, attributes: { trait: panel === selected ? 'vivid' : 'pale' }
    })));
    for (const { action, panel } of tabs) {
        const actionId = ensureId(action);
        const panelId = ensureId(panel);
        const active = panel === selected;
        manageAttributes(action, {
            role: 'tab', 'aria-controls': panelId,
            'aria-selected': String(active), tabindex: active ? '0' : '-1'
        });
        manageAttributes(panel, {
            role: 'tabpanel', 'aria-labelledby': actionId,
            hidden: active ? null : '', tabindex: active ? '0' : null
        });
    }
}

function readTabs() {
    if (!host || disposed) return;
    const children = Array.from(host.children);
    const buttons = children.filter((el): el is HTMLElement => el instanceof HTMLElement
        && el.localName === 'coral-button' && el.getAttribute('slot') === 'tabs');
    const panels = children.filter((el): el is HTMLElement => el instanceof HTMLElement
        && el.localName === 'coral-tab' && !el.getAttribute('slot'));
    tabs = buttons.flatMap((button, index) => {
        const action = Array.from(button.children).find((el): el is HTMLButtonElement => el instanceof HTMLButtonElement);
        const panel = panels[index];
        return action && panel ? [{ button, action, panel }] : [];
    });
}

function isEnabled({ action, button }: Tab) {
    return !action.disabled && !button.hasAttribute('disabled');
}

function applySelection(tab?: Tab) {
    if (tab && isEnabled(tab)) selected = tab.panel;
    else if (!tabs.some(tab => tab.panel === selected && isEnabled(tab))) {
        selected = tabs.find(isEnabled)?.panel;
    }
    updateAttributes();
}

function synchronize() {
    readTabs();
    applySelection();
}

function select(index: number) {
    if (disposed || !Number.isInteger(index)) return;
    readTabs();
    applySelection(tabs[index]);
}

function onClick(event: MouseEvent) {
    if (event.defaultPrevented) return;
    readTabs();
    const path = event.composedPath();
    const tab = tabs.find(tab => path.includes(tab.action));
    applySelection(tab);
    if (tab && isEnabled(tab) && list.value) scrollToItem(list.value, tab.button, { onlyIfHidden: true });
}

function onKeydown(event: KeyboardEvent) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const { key } = event;
    if (key !== 'ArrowRight' && key !== 'ArrowLeft' && key !== 'Home' && key !== 'End') return;
    readTabs();
    const enabled = tabs.filter(isEnabled);
    const path = event.composedPath();
    const index = enabled.findIndex(tab => path.includes(tab.action));
    if (index < 0) return;
    const rtl = host && getComputedStyle(host).direction === 'rtl';
    let target: number;
    switch (key) {
        case 'ArrowRight': target = index + (rtl ? -1 : 1); break;
        case 'ArrowLeft': target = index + (rtl ? 1 : -1); break;
        case 'Home': target = 0; break;
        case 'End': target = enabled.length - 1; break;
    }
    event.preventDefault();
    const tab = enabled[(target + enabled.length) % enabled.length];
    applySelection(tab);
    tab.action.focus({ preventScroll: true });
    if (list.value) scrollToItem(list.value, tab.button, { immediate: true, onlyIfHidden: true });
}

function affectsTabs({ target, type, attributeName, addedNodes, removedNodes }: MutationRecord) {
    if (type === 'childList') {
        return target === host || (target instanceof HTMLElement && target.parentElement === host
            && target.localName === 'coral-button'
            && [...addedNodes, ...removedNodes].some(node => node instanceof HTMLButtonElement));
    }
    if (!(target instanceof Element) || !attributeName) return false;
    if (attributeName === 'slot') return target.parentElement === host;
    if (attributeName === 'disabled') return tabs.some(tab => tab.action === target || tab.button === target);
    if (attributeName === 'id') {
        return tabs.some(({ action, panel }) =>
            (action === target && panel.getAttribute('aria-labelledby') !== target.id)
            || (panel === target && action.getAttribute('aria-controls') !== target.id));
    }
    const entry = managed.get(target)?.get(attributeName);
    return entry !== undefined && target.getAttribute(attributeName) !== entry.current;
}

onMounted(synchronize);
useMutationObserver(host, records => {
    if (!disposed && records.some(affectsTabs)) synchronize();
}, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ['slot', 'disabled', 'id', 'role', 'aria-controls', 'aria-selected', 'aria-labelledby', 'tabindex', 'hidden']
});
const methods = { select };
if (host) instances.set(host, methods);
defineExpose({ select: (index: number) => host && instances.get(host)?.select(index) });
onBeforeUnmount(() => {
    disposed = true;
    releaseRemovedAttributes(new Set());
    if (host && instances.get(host) === methods) instances.delete(host);
});
</script>

<template>
    <div class="tabs" :class="{ dark: theme === 'dark' }" part="base">
        <div ref="list" class="tablist" role="tablist" :aria-label="label" part="tablist"
             @click="onClick" @keydown="onKeydown">
            <slot name="tabs"></slot>
        </div>
        <div class="panels" part="panel"><slot></slot></div>
    </div>
</template>

<style lang="less" src="./CoralTabs.less"></style>
