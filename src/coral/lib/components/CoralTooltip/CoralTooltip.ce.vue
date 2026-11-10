<script setup lang="ts">
import { computed, onUnmounted, ref, shallowRef, useTemplateRef, watch, watchEffect } from "vue";
import { useEventListener, useMutationObserver } from "@vueuse/core";
import { useSlottedContent } from "../../../../common/useful";
import CoralCopyButton from "../CoralCopyButton/CoralCopyButton.vue";

const props = withDefaults(defineProps<{
    label?: string;
    placement?: string;
    panelLabel?: string;
    copyValue?: string;
    copyLabel?: string;
}>(), {
    copyLabel: "Скопировать",
    placement: "bottom-end",
});

const actionSelector = 'button, a[href], input, [role="button"], [tabindex]';
const slotted = useSlottedContent();
const trigger = computed(() => slotted.value.trigger?.[0]);
const action = shallowRef<HTMLElement>();
const triggerWrapper = useTemplateRef<HTMLSpanElement>("triggerWrapper");
const panel = useTemplateRef<HTMLDivElement>("panel");
const open = ref(false);
const copyStatus = ref("");
let pinned = false;
let pointerType = "";
let openOnPointerDown = false;
let hoverCloseTimer: ReturnType<typeof setTimeout> | undefined;

function updateAction() {
    const element = trigger.value;
    action.value = element?.matches(actionSelector) ? element
        : element?.querySelector<HTMLElement>(actionSelector)
          ?? element?.shadowRoot?.querySelector<HTMLElement>(actionSelector)
          ?? (element instanceof HTMLElement ? element : element ? triggerWrapper.value ?? undefined : undefined);
}

watch([trigger, triggerWrapper], updateAction, { immediate: true });
watch(trigger, (_, previous) => {
    if (previous) panel.value?.hidePopover?.();
});
useMutationObserver(trigger, updateAction, { childList: true, subtree: true });

watch(action, (element, _, onCleanup) => {
    if (!element) return;
    const needsSemantics = !element.matches(actionSelector);
    const attributes = ["aria-haspopup", "aria-expanded"];
    if (needsSemantics) attributes.push("role", "tabindex");
    if (needsSemantics && props.label && !element.hasAttribute("aria-label")) attributes.push("aria-label");
    const original = attributes.map(name => element.getAttribute(name));
    element.setAttribute("aria-haspopup", "dialog");
    if (needsSemantics) {
        element.setAttribute("role", "button");
        element.tabIndex = 0;
        if (props.label && !element.hasAttribute("aria-label")) element.setAttribute("aria-label", props.label);
    }
    onCleanup(() => attributes.forEach((name, index) => {
        const value = original[index];
        if (value === null) element.removeAttribute(name);
        else element.setAttribute(name, value);
    }));
}, { immediate: true, flush: "sync" });
watchEffect(() => action.value?.setAttribute("aria-expanded", String(open.value)));

function cancelHoverClose() {
    clearTimeout(hoverCloseTimer);
}

const opposite = { top: "bottom", right: "left", bottom: "top", left: "right" } as const;
type Side = keyof typeof opposite;

function clamp(value: number, min: number, max: number) {
    return Math.max(min, Math.min(value, max));
}

function position() {
    const target = action.value?.getClientRects().length ? action.value : triggerWrapper.value;
    const popup = panel.value;
    if (!target || !popup?.matches(":popover-open")) return;

    const gap = 8;
    const anchor = target.getBoundingClientRect();
    const { clientWidth, clientHeight } = target.ownerDocument.documentElement;
    const [requestedSide, align] = /^(top|right|bottom|left)(?:-(start|end))?$/.test(props.placement)
        ? props.placement.split("-") : ["bottom", "end"];
    const preferred = requestedSide as Side;
    const vertical = preferred === "top" || preferred === "bottom";
    const available = {
        top: anchor.top - 2 * gap,
        right: clientWidth - anchor.right - 2 * gap,
        bottom: clientHeight - anchor.bottom - 2 * gap,
        left: anchor.left - 2 * gap,
    };
    popup.style.removeProperty("--available-height");
    popup.style.removeProperty("--available-width");
    const naturalSize = vertical ? popup.offsetHeight : popup.offsetWidth;
    const alternative = opposite[preferred];
    const side = naturalSize > available[preferred] && available[alternative] > available[preferred]
        ? alternative : preferred;
    popup.style.setProperty("--available-height", `${Math.max(0, vertical ? available[side] : clientHeight - 2 * gap)}px`);
    if (!vertical) popup.style.setProperty("--available-width", `${Math.max(0, available[side])}px`);

    const width = popup.offsetWidth;
    const height = popup.offsetHeight;
    const rtl = vertical && getComputedStyle(target).direction === "rtl";
    const start = vertical ? anchor.left : anchor.top;
    const end = vertical ? anchor.right : anchor.bottom;
    const crossSize = vertical ? width : height;
    const crossLimit = vertical ? clientWidth : clientHeight;
    let cross = (start + end - crossSize) / 2;
    if (align) cross = (align === "start") !== rtl ? start : end - crossSize;
    cross = clamp(cross, gap, crossLimit - crossSize - gap);

    const left = vertical ? cross : side === "left" ? anchor.left - gap - width : anchor.right + gap;
    const top = !vertical ? cross : side === "top" ? anchor.top - gap - height : anchor.bottom + gap;
    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
    popup.style.setProperty("--arrow-offset", `${clamp((start + end) / 2 - cross, 10, crossSize - 10)}px`);
    popup.dataset.side = side;
}

function onToggle() {
    const popup = panel.value;
    if (!popup) return;
    open.value = popup.matches(":popover-open");
    if (open.value) {
        position();
    } else {
        pinned = false;
        copyStatus.value = "";
    }
}

function isDisabled() {
    return !action.value || action.value.matches(':disabled, [aria-disabled="true"]')
        || Boolean(trigger.value?.matches('[disabled], [aria-disabled="true"]'));
}

function onTriggerPointerDown(event: PointerEvent) {
    pointerType = event.pointerType;
    openOnPointerDown = Boolean(panel.value?.matches(":popover-open"));
}

function onTriggerClick(event: MouseEvent) {
    if (event.defaultPrevented || isDisabled()) return;
    event.preventDefault();

    const popup = panel.value;
    if (!popup) return;
    cancelHoverClose();
    const pointerClick = event.detail > 0;
    const input = (event as PointerEvent).pointerType || pointerType;
    if (pointerClick && input === "mouse") {
        // A pointer click on the trigger can dismiss the native popover before click runs.
        if (openOnPointerDown) {
            popup.showPopover?.();
            position();
        }
        return;
    }

    const wasOpen = pointerClick ? openOnPointerDown : popup.matches(":popover-open") && pinned;
    pinned = !wasOpen;
    popup.togglePopover?.(pinned);
    if (pinned) position();
}

function onTriggerKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
        onEscape(event);
        return;
    }
    if (event.defaultPrevented || isDisabled() || (event.key !== "Enter" && event.key !== " ")) return;
    if (event.composedPath().some(element => element instanceof HTMLElement && element.matches("button, a[href], input"))) return;

    event.preventDefault();
    if (!event.repeat) action.value?.click();
}

function onTriggerEnter(event: PointerEvent) {
    if (event.pointerType !== "mouse" || isDisabled()) return;
    cancelHoverClose();
    panel.value?.showPopover?.();
    position();
}

function onEscape(event: KeyboardEvent) {
    if (!panel.value?.matches(":popover-open")) return;
    event.preventDefault();
    event.stopPropagation();
    panel.value.hidePopover();
    action.value?.focus();
}

function scheduleHoverClose(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    cancelHoverClose();
    hoverCloseTimer = setTimeout(() => {
        if (!pinned && !panel.value?.matches(":focus-within")) panel.value?.hidePopover?.();
    }, 120);
}

watch(() => props.placement, position, { flush: "post" });
useEventListener(() => open.value ? window : null, ["scroll", "resize"], position, { capture: true, passive: true });
onUnmounted(cancelHoverClose);
</script>

<template>
    <span ref="triggerWrapper" class="trigger" part="trigger" @pointerdown="onTriggerPointerDown"
          @click="onTriggerClick" @keydown="onTriggerKeydown"
          @pointerenter="onTriggerEnter" @pointerleave="scheduleHoverClose">
        <slot name="trigger"></slot>
    </span>

    <div ref="panel" class="panel" part="panel" popover="auto" role="dialog"
         :aria-label="props.panelLabel || props.label || 'Подсказка'" @toggle="onToggle" @keydown.esc="onEscape"
         @pointerenter="cancelHoverClose" @pointerleave="scheduleHoverClose">
        <div class="content" :class="{ 'with-copy': props.copyValue }" part="content">
            <div class="body"><slot></slot></div>
            <CoralCopyButton v-if="props.copyValue" :value="props.copyValue" :label="props.copyLabel"
                             @status="copyStatus = $event" />
            <span v-if="props.copyValue" class="status" role="status">{{ copyStatus }}</span>
        </div>
    </div>
</template>

<style lang="less" src="./CoralTooltip.less"></style>
