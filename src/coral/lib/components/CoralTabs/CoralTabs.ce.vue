<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, shallowRef, useHost } from 'vue';
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useCommonTheme } from '../../../../common/useful.ts';

interface Props extends Themed { label?: string; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults, label: 'Вкладки' });
const theme = useCommonTheme(props);
const host = useHost();
interface TabLabel { element: Element; marker: Comment; }
interface Tab {
    panel: Element;
    id: string;
    slot: string | null;
    labels: TabLabel[];
    fallback: string;
}
const tabs = shallowRef<Tab[]>([]);
const selected = ref('');
let nextId = 0;
let observer: MutationObserver | undefined;

function restore(tab: Tab) {
    for (const { element, marker } of tab.labels) {
        // A caller may deliberately remove a projected label while tabs are live.
        if (element.parentNode === host && marker.parentNode === tab.panel) {
            element.setAttribute('slot', 'label');
            marker.replaceWith(element);
        } else marker.remove();
    }
    if (tab.panel.getAttribute('slot') === tab.id) {
        if (tab.slot === null) tab.panel.removeAttribute('slot');
        else tab.panel.setAttribute('slot', tab.slot);
    }
}

function synchronize() {
    if (!host) return;
    const panels = Array.from(host.children).filter(element => element.localName === 'coral-tab');
    for (const tab of tabs.value) if (!panels.includes(tab.panel)) restore(tab);
    const previous = new Map(tabs.value.map(tab => [tab.panel, tab]));
    const next = panels.map((panel, index) => {
        const tab = previous.get(panel) ?? {
            panel, id: `coral-tab-${nextId++}`, slot: panel.getAttribute('slot'), labels: [], fallback: '',
        };
        tab.labels = tab.labels.filter(({ element, marker }) => {
            if (element.parentNode === host && element.getAttribute('slot') === `${tab.id}-label`) return true;
            marker.remove();
            return false;
        });
        for (const element of Array.from(panel.children).filter(child => child.getAttribute('slot') === 'label')) {
            const marker = document.createComment('coral-tab label');
            element.before(marker);
            element.setAttribute('slot', `${tab.id}-label`);
            host.append(element);
            tab.labels.push({ element, marker });
        }
        if (panel.getAttribute('slot') !== tab.id) panel.setAttribute('slot', tab.id);
        tab.fallback = panel.getAttribute('label') || `Вкладка ${index + 1}`;
        return tab;
    });
    tabs.value = next;
    if (!next.some(tab => tab.id === selected.value)) selected.value = next[0]?.id ?? '';
}

async function activate(index: number, focus = false) {
    const tab = tabs.value[index];
    if (!tab) return;
    selected.value = tab.id;
    await nextTick();
    const button = host?.shadowRoot?.getElementById(`${tab.id}-button`);
    if (focus) button?.focus({ preventScroll: true });
    const list = button?.closest('.tablist');
    if (button && list) {
        const itemRect = button.getBoundingClientRect();
        const listRect = list.getBoundingClientRect();
        const listStyle = getComputedStyle(list);
        const left = listStyle.direction === 'rtl'
            ? itemRect.right - listRect.right + parseFloat(listStyle.paddingRight)
            : itemRect.left - listRect.left - parseFloat(listStyle.paddingLeft);
        const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
        list.scrollBy({ left, behavior: focus || reducedMotion ? 'instant' : 'smooth' });
    }
}
function onKeydown(event: KeyboardEvent, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey || !tabs.value.length) return;
    const rtl = host && getComputedStyle(host).direction === 'rtl';
    let target: number;
    switch (event.key) {
        case 'ArrowRight': target = index + (rtl ? -1 : 1); break;
        case 'ArrowLeft': target = index + (rtl ? 1 : -1); break;
        case 'Home': target = 0; break;
        case 'End': target = tabs.value.length - 1; break;
        default: return;
    }
    event.preventDefault();
    void activate((target + tabs.value.length) % tabs.value.length, true);
}
onMounted(() => {
    if (!host) return;
    synchronize();
    observer = new MutationObserver(synchronize);
    observer.observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ['slot', 'label'] });
});
onBeforeUnmount(() => {
    observer?.disconnect();
    tabs.value.forEach(restore);
});
</script>

<template>
    <div class="tabs" :class="{ dark: theme === 'dark' }" part="base">
        <div class="tablist" role="tablist" :aria-label="label" part="tablist">
            <coral-button v-for="(tab, index) in tabs" :key="tab.id" :theme="theme"
                          :trait="selected === tab.id ? 'vivid' : 'pale'">
                <button :id="`${tab.id}-button`" type="button" role="tab"
                    :aria-controls="`${tab.id}-panel`" :aria-selected="selected === tab.id"
                    :tabindex="selected === tab.id ? 0 : -1" part="tab" @click="activate(index)" @keydown="onKeydown($event, index)">
                    <slot :name="`${tab.id}-label`">{{ tab.fallback }}</slot>
                </button>
            </coral-button>
        </div>
        <div v-for="tab in tabs" :id="`${tab.id}-panel`" :key="tab.id" role="tabpanel" :aria-labelledby="`${tab.id}-button`"
             :hidden="selected !== tab.id" tabindex="0" part="panel" class="panel"><slot :name="tab.id"></slot></div>
    </div>
</template>

<style lang="less" src="./CoralTabs.less"></style>
