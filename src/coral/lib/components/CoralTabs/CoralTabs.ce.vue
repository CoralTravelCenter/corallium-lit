<script lang="ts">
const instances = new WeakMap<HTMLElement, { select: (index: number) => void }>();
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
let tabs: Tab[] = [];
let selected: HTMLElement | undefined;
const ids = new WeakMap<Element, string>();
let disposed = false;

function id(element: Element) {
    if (element.id) return element.id;
    let value = ids.get(element);
    if (!value) ids.set(element, value = `coral-tab-${crypto.randomUUID()}`);
    return value;
}

function updateAttributes() {
    syncDefaults(tabs.flatMap((tab): Parameters<typeof syncDefaults>[0] => {
        const active = tab.panel === selected;
        return [
            { element: tab.button, attributes: { trait: active ? 'vivid' : 'pale' } },
            { element: tab.action, attributes: {
                id: id(tab.action), role: 'tab', 'aria-controls': id(tab.panel),
                'aria-selected': String(active), tabindex: active ? '0' : '-1'
            } },
            { element: tab.panel, attributes: {
                id: id(tab.panel), role: 'tabpanel', 'aria-labelledby': id(tab.action),
                hidden: active ? null : '', tabindex: '0'
            } }
        ];
    }));
}

function synchronize() {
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
    if (!tabs.some(tab => tab.panel === selected)) selected = tabs[0]?.panel;
    updateAttributes();
}

function select(index: number) {
    if (disposed || !Number.isInteger(index)) return;
    synchronize();
    const tab = tabs[index];
    if (!tab) return;
    selected = tab.panel;
    updateAttributes();
}

function onClick(event: MouseEvent) {
    if (event.defaultPrevented) return;
    synchronize();
    const index = tabs.findIndex(tab => event.composedPath().includes(tab.action));
    const tab = tabs[index];
    if (!tab || tab.action.disabled || tab.button.hasAttribute('disabled')) return;
    select(index);
    if (list.value) scrollToItem(list.value, tab.button);
}

function onKeydown(event: KeyboardEvent) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    synchronize();
    const enabled = tabs.filter(tab => !tab.action.disabled && !tab.button.hasAttribute('disabled'));
    const index = enabled.findIndex(tab => event.composedPath().includes(tab.action));
    if (index < 0) return;
    const rtl = host && getComputedStyle(host).direction === 'rtl';
    let target: number;
    switch (event.key) {
        case 'ArrowRight': target = index + (rtl ? -1 : 1); break;
        case 'ArrowLeft': target = index + (rtl ? 1 : -1); break;
        case 'Home': target = 0; break;
        case 'End': target = enabled.length - 1; break;
        default: return;
    }
    event.preventDefault();
    const tab = enabled[(target + enabled.length) % enabled.length];
    select(tabs.indexOf(tab));
    tab.action.focus({ preventScroll: true });
    if (list.value) scrollToItem(list.value, tab.button, { immediate: true });
}

onMounted(synchronize);
useMutationObserver(host, synchronize, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['slot']
});
const methods = { select };
if (host) instances.set(host, methods);
defineExpose({ select: (index: number) => host && instances.get(host)?.select(index) });
onBeforeUnmount(() => {
    disposed = true;
    if (host && instances.get(host) === methods) instances.delete(host);
});
</script>

<template>
    <div class="tabs" :class="{ dark: theme === 'dark' }" part="base">
        <div ref="list" class="tablist" role="tablist" :aria-label="label" part="tablist"
             @click="onClick" @keydown="onKeydown">
            <slot name="tabs" @slotchange="synchronize"></slot>
        </div>
        <div class="panels" part="panel"><slot @slotchange="synchronize"></slot></div>
    </div>
</template>

<style lang="less" src="./CoralTabs.less"></style>
