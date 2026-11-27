<script setup lang="ts">
import { useDefaultAttributes } from "../../../../common/useDefaultAttributes.ts";

import { computed, onScopeDispose, ref, useTemplateRef, watchEffect } from "vue";
import { useCommonTheme, useHostElement } from "../../../../common/useful.ts";
import { get, useEventListener } from "@vueuse/core";

import IconSvgFilter from "../IconSvgFilter/IconSvgFilter.vue";
import {
    type Disabled, disabledDefaults,
    type Shaped,
    shapedDefaults,
    type Themed,
    themedDefaults
} from "../../../../common/component-props.ts";
import type { ButtonSize, ButtonTrait } from "../../../../common/types.ts";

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
    const disabled = Boolean(props.disabled);
    syncActionDefaults(element ? [{ element, attributes: {
        disabled: disabled ? '' : null,
        ...(element instanceof HTMLAnchorElement ? {
            'aria-disabled': disabled ? 'true' : null,
            tabindex: disabled ? '-1' : null
        } : {})
    } }] : []);
});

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

<style lang="less" src="./styles/index.less"></style>

<style lang="less">
:host {
    --coral-button-icon-filter-unique-url: v-bind(iconFilterUniqueUrl);
}
</style>
