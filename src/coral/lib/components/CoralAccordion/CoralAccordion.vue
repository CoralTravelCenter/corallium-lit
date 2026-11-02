<script setup lang="ts">
import { onMounted, onUnmounted, ref, useHost, watch } from 'vue';
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useCommonTheme } from '../../../../common/useful.ts';
import { accordionConnections, joinAccordionGroup } from './group.ts';

defineOptions({ inheritAttrs: false });
interface Props extends Themed { name?: string; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults });
const emit = defineEmits<{ toggle: [state: { open: boolean }] }>();
const theme = useCommonTheme(props);
const host = useHost();
const details = ref<HTMLDetailsElement>();
let group: ReturnType<typeof joinAccordionGroup> | undefined;
let observer: MutationObserver | undefined;
let lastEmitted = false;

function synchronize(open: boolean) {
    if (!host || !details.value) return;
    if (details.value.open !== open) details.value.open = open;
    if (host.hasAttribute('open') !== open) host.toggleAttribute('open', open);
    if (open) group?.claim();
}

function updateGroup(connected = Boolean(host?.isConnected)) {
    group?.leave();
    group = undefined;
    if (host && connected && props.name) {
        group = joinAccordionGroup(host, props.name, () => synchronize(false));
        if (details.value?.open) group.claim();
    }
}

function onToggle() {
    const open = Boolean(details.value?.open);
    synchronize(open);
    if (open !== lastEmitted) {
        lastEmitted = open;
        emit('toggle', { open });
    }
}

watch(() => props.name, () => updateGroup());
onMounted(() => {
    if (!host || !details.value) return;
    lastEmitted = host.hasAttribute('open');
    synchronize(lastEmitted);
    accordionConnections.set(host, updateGroup);
    updateGroup();
    observer = new MutationObserver(records => {
        // Like native toggle, coalesce rapid changes to the latest state. Our own
        // reflection writes settle without new mutations when both sides agree.
        const latest = records[records.length - 1];
        if (latest) synchronize(latest.target === host ? host.hasAttribute('open') : Boolean(details.value?.open));
    });
    observer.observe(host, { attributes: true, attributeFilter: ['open'] });
    observer.observe(details.value, { attributes: true, attributeFilter: ['open'] });
});
onUnmounted(() => {
    observer?.disconnect();
    group?.leave();
    if (host) accordionConnections.delete(host);
});
</script>

<template>
    <details ref="details" class="accordion" :class="{ dark: theme === 'dark' }" part="base" @toggle="onToggle">
        <summary part="summary">
            <span class="label"><slot name="summary"></slot></span>
            <span class="icon" part="icon" aria-hidden="true">
                <slot name="icon"><svg viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg></slot>
            </span>
        </summary>
        <div class="content" part="content"><slot></slot></div>
    </details>
</template>

<style lang="less" src="./CoralAccordion.less"></style>
