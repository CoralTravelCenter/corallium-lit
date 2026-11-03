<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, useHost, watch, watchEffect } from 'vue';
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useCommonTheme } from '../../../../common/useful.ts';

interface Props extends Themed { label?: string; topOffset?: number; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults, label: 'Разделы страницы', topOffset: 0 });
const theme = useCommonTheme(props);
const host = useHost();
const offsetCss = computed(() => `${Number.isFinite(Number(props.topOffset)) ? Math.max(0, Number(props.topOffset)) : 0}px`);
const offsetProperty = '--coral-page-nav-top-offset';
const originalOffset = host?.style.getPropertyValue(offsetProperty);
const originalOffsetPriority = host?.style.getPropertyPriority(offsetProperty);
// Vue's CSS v-bind variables belong to the rendered root, whereas sticky top
// belongs to the custom-element host. Publish this value on its actual owner.
watchEffect(() => host?.style.setProperty(offsetProperty, offsetCss.value));
let links: HTMLAnchorElement[] = [];
const originalCurrent = new Map<HTMLAnchorElement, string | null>();
const buttons = new Map<HTMLAnchorElement, HTMLElement>();
let observer: MutationObserver | undefined;
let ownerObserver: MutationObserver | undefined;
let origin: Comment | undefined;
let resizeObserver: ResizeObserver | undefined;
let frame = 0;
let releaseFocus: (() => void) | undefined;

function targetOf(link: HTMLAnchorElement): HTMLElement | null {
    const url = new URL(link.href, document.baseURI);
    if (!url.hash || url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return null;
    let id: string;
    try { id = decodeURIComponent(url.hash.slice(1)); } catch { return null; }
    const root = host?.getRootNode();
    return root instanceof Document || root instanceof ShadowRoot ? root.getElementById(id) : null;
}
function offset() { return parseFloat(offsetCss.value) + (host?.getBoundingClientRect().height ?? 0); }
function restoreCurrent(link: HTMLAnchorElement) {
    const original = originalCurrent.get(link);
    if (original === null || original === undefined) link.removeAttribute('aria-current');
    else link.setAttribute('aria-current', original);
    originalCurrent.delete(link);
}
function restoreButton(link: HTMLAnchorElement) {
    const button = buttons.get(link);
    if (button) {
        if (button.parentNode === host && link.parentNode === button) button.replaceWith(link);
        else if (button.parentNode === host) button.remove();
        buttons.delete(link);
    }
}
function moveToContainer() {
    if (!host?.isConnected) return;
    const container = host.parentElement?.closest('.row-outer-container');
    if (!container || (host.parentElement === container && container.firstElementChild === host)) return;
    origin = host.ownerDocument.createComment('coral-page-nav origin');
    host.before(origin);
    ownerObserver = new MutationObserver(() => {
        if (!origin?.isConnected) {
            ownerObserver?.disconnect();
            host.remove();
        }
    });
    ownerObserver.observe(origin.getRootNode(), { childList: true, subtree: true });
    container.prepend(host);
    scheduleUpdate();
}
function setCurrent(active?: HTMLAnchorElement) {
    const changed = active?.getAttribute('aria-current') !== 'location';
    for (const link of links) {
        if (link === active) {
            if (link.getAttribute('aria-current') !== 'location') link.setAttribute('aria-current', 'location');
        } else if (link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
        const button = buttons.get(link);
        const trait = link === active ? 'vivid' : 'pale';
        if (button?.getAttribute('trait') !== trait) button?.setAttribute('trait', trait);
    }
    const nav = host?.shadowRoot?.querySelector('nav');
    if (changed && active && nav) {
        const linkRect = (buttons.get(active) ?? active).getBoundingClientRect();
        const navRect = nav.getBoundingClientRect();
        const navStyle = getComputedStyle(nav);
        const left = navStyle.direction === 'rtl'
            ? linkRect.right - navRect.right + parseFloat(navStyle.paddingRight)
            : linkRect.left - navRect.left - parseFloat(navStyle.paddingLeft);
        nav.scrollBy({ left, behavior: 'instant' });
    }
}
function updateCurrent() {
    frame = 0;
    const targets = links.flatMap(link => {
        const target = targetOf(link);
        return target && target.getClientRects().length ? [{ link, top: target.getBoundingClientRect().top }] : [];
    }).sort((a, b) => a.top - b.top);
    let active = targets[0]?.link;
    for (const target of targets) if (target.top <= offset() + 1) active = target.link;
    const last = targets[targets.length - 1];
    if (last && last.top < window.innerHeight && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) active = last.link;
    setCurrent(active);
}
function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateCurrent);
}
function collectLinks() {
    if (!host) return;
    const next = Array.from(host.children).flatMap(element => {
        if (element instanceof HTMLAnchorElement) return [element];
        const link = links.find(link => buttons.get(link) === element && link.parentNode === element);
        return link ? [link] : [];
    });
    for (const link of links) if (!next.includes(link)) {
        restoreCurrent(link);
        restoreButton(link);
    }
    links = next;
    for (const link of links) {
        if (!originalCurrent.has(link)) originalCurrent.set(link, link.getAttribute('aria-current'));
        if (!buttons.has(link)) {
            const button = host.ownerDocument.createElement('coral-button');
            button.setAttribute('theme', theme.value);
            button.setAttribute('trait', link.getAttribute('aria-current') === 'location' ? 'vivid' : 'pale');
            link.before(button);
            button.append(link);
            buttons.set(link, button);
        }
    }
    resizeObserver?.disconnect();
    resizeObserver?.observe(host);
    for (const link of links) {
        const target = targetOf(link);
        if (target) resizeObserver?.observe(target);
    }
    scheduleUpdate();
}
function focusTarget(target: HTMLElement) {
    releaseFocus?.();
    const original = target.getAttribute('tabindex');
    if (original === null) target.setAttribute('tabindex', '-1');
    const restore = () => {
        target.removeEventListener('blur', restore);
        if (original === null && target.getAttribute('tabindex') === '-1') target.removeAttribute('tabindex');
        releaseFocus = undefined;
    };
    releaseFocus = restore;
    target.addEventListener('blur', restore, { once: true });
    target.focus({ preventScroll: true });
}
function onClick(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.composedPath().find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement && links.includes(node));
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const target = targetOf(link);
    if (!target) return;
    event.preventDefault();
    if (location.hash !== new URL(link.href).hash) history.pushState(null, '', link.href);
    const top = target.getBoundingClientRect().top + window.scrollY - offset();
    focusTarget(target);
    window.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    setCurrent(link);
}
watch(() => props.topOffset, scheduleUpdate);
watch(theme, () => {
    for (const button of buttons.values()) button.setAttribute('theme', theme.value);
});
onMounted(() => {
    if (!host) return;
    resizeObserver = new ResizeObserver(scheduleUpdate);
    collectLinks();
    observer = new MutationObserver(collectLinks);
    observer.observe(host, { childList: true, attributes: true, subtree: true, attributeFilter: ['href'] });
    host.addEventListener('click', onClick);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    window.addEventListener('popstate', scheduleUpdate);
    // Move synchronously within one task so Vue keeps the custom-element instance.
    queueMicrotask(moveToContainer);
});
onBeforeUnmount(() => {
    if (originalOffset) host?.style.setProperty(offsetProperty, originalOffset, originalOffsetPriority);
    else host?.style.removeProperty(offsetProperty);
    observer?.disconnect();
    ownerObserver?.disconnect();
    origin?.remove();
    resizeObserver?.disconnect();
    cancelAnimationFrame(frame);
    releaseFocus?.();
    links.forEach(restoreCurrent);
    links.forEach(restoreButton);
    host?.removeEventListener('click', onClick);
    window.removeEventListener('scroll', scheduleUpdate);
    window.removeEventListener('resize', scheduleUpdate);
    window.removeEventListener('hashchange', scheduleUpdate);
    window.removeEventListener('popstate', scheduleUpdate);
});
</script>

<template>
    <nav class="page-nav" :class="{ dark: theme === 'dark' }" :aria-label="label" part="base"><slot></slot></nav>
</template>

<style lang="less" src="./CoralPageNav.less"></style>
