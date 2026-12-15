<script setup lang="ts">
import {useDefaultAttributes} from '../../../../common/useDefaultAttributes.ts';
import {useEventListener, useMediaQuery, useMutationObserver, useRafFn, useResizeObserver} from '@vueuse/core';
import {computed, onBeforeUnmount, onMounted, useHost, useTemplateRef, watch} from 'vue';
import {type Themed, themedDefaults} from '../../../../common/component-props.ts';
import {useCommonTheme} from '../../../../common/useful.ts';
import {useHorizontalItemScroll} from '../../../../common/useHorizontalItemScroll.ts';

defineOptions({inheritAttrs: false});

interface Props extends Themed {
	label?: string;
}

const props = withDefaults(defineProps<Props>(), {
	...themedDefaults,
	label: 'Разделы страницы'
});

const theme = useCommonTheme(props);
const host = useHost();
const panel = useTemplateRef<HTMLElement>('panel');
const scrollToItem = useHorizontalItemScroll();
const document = host?.ownerDocument;
const view = document?.defaultView;
const isTabletOrWider = useMediaQuery('(min-width: 768px)', {window: view ?? undefined});
const isDesktop = useMediaQuery('(min-width: 992px)', {window: view ?? undefined});
const headerHeight = computed(() => isDesktop.value ? 0 : isTabletOrWider.value ? 41 : 57);
const headerProperty = '--page-nav-header-height';
const previousHeaderHeight = host?.style.getPropertyValue(headerProperty) ?? '';
const previousHeaderPriority = host?.style.getPropertyPriority(headerProperty) ?? '';
const scrollStyle = document?.documentElement.style;
const paddingProperty = 'scroll-padding-top';
const fixedClasses = ['is-fixed', 'layout-container-limit', 'center'];
const anchorGap = 16;
let spacer: HTMLDivElement | undefined;
let measuredHeight: number | undefined;
let appliedPadding: string | undefined;
let previousPadding = '';
let previousPaddingPriority = '';

interface NavigationItem {
	link: HTMLAnchorElement;
	button: HTMLElement;
}

const items = new Map<HTMLAnchorElement, NavigationItem>();
let activeItem: NavigationItem | undefined;

const syncNavigationDefaults = useDefaultAttributes();
function syncItemAttributes() {
    syncNavigationDefaults([...items.values()].flatMap((item): Parameters<typeof syncNavigationDefaults>[0] => [
        {element: item.button, attributes: {trait: activeItem === item ? 'vivid' : 'pale'}},
        {element: item.link, attributes: {'aria-current': activeItem === item ? 'location' : null}}
    ]));
}

function syncItems() {
	if (!host) return;
	const links = new Set(host.querySelectorAll<HTMLAnchorElement>(':scope > coral-button > a[href^="#"]'));
	for (const [link, item] of items) {
		if (links.has(link) && link.parentElement === item.button) continue;
		items.delete(link);
		if (activeItem === item) activeItem = undefined;
	}
	for (const link of links) {
		const button = link.parentElement;
		if (!button || items.has(link)) continue;
		items.set(link, {link, button});
	}
	syncItemAttributes();
}

function getSection(link: HTMLAnchorElement) {
	const fragment = link.getAttribute('href')?.slice(1);
	if (!fragment) return;
	try {
		return document?.getElementById(decodeURIComponent(fragment)) ?? document?.getElementById(fragment);
	} catch {
		return document?.getElementById(fragment);
	}
}

function setActiveItem(item: NavigationItem | undefined) {
	if (activeItem === item) return;
	activeItem = item;
	syncItemAttributes();
	if (!item) return;
	if (panel.value) scrollToItem(panel.value, item.button, {onlyIfHidden: true});
}

function syncActiveItem(height: number) {
	if (!document || !view) return;
	const scroller = document.scrollingElement;
	const atBottom = scroller && scroller.scrollTop > 0
		&& scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop <= 1;
	const activationLine = atBottom ? view.innerHeight - 1 : height + anchorGap + 1;
	let current: NavigationItem | undefined;
	let closestTop = -Infinity;
	for (const item of items.values()) {
		const section = getSection(item.link);
		if (!section?.getClientRects().length) continue;
		const {top} = section.getBoundingClientRect();
		if (top <= activationLine && top > closestTop) {
			closestTop = top;
			current = item;
		}
	}
	setActiveItem(current);
}

function selectOnClick(event: MouseEvent) {
	if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
	const link = event.target instanceof Element ? event.target.closest('a') : null;
	if (!(link instanceof HTMLAnchorElement) || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
	const item = items.get(link);
	if (item && getSection(link)) setActiveItem(item);
}

function syncLayout() {
	if (!host?.isConnected || !document || !scrollStyle) return;

	const anchor = spacer ?? host;
	const bounds = anchor.getBoundingClientRect();
	const shouldFix = bounds.top <= headerHeight.value && bounds.height > 0;
	if (shouldFix && !spacer) {
		spacer = document.createElement('div');
		spacer.setAttribute('aria-hidden', 'true');
		spacer.style.height = `${bounds.height}px`;
		host.before(spacer);
		host.classList.add(...fixedClasses);
	} else if (!shouldFix && spacer) {
		host.classList.remove(...fixedClasses);
		spacer.remove();
		spacer = undefined;
	}

	const height = anchor === host && !spacer ? bounds.height : host.getBoundingClientRect().height;
	if (spacer && spacer.style.height !== `${height}px`) spacer.style.height = `${height}px`;
	const totalHeight = height + headerHeight.value;
	syncScrollPadding(totalHeight);
	syncActiveItem(totalHeight);
}

function syncScrollPadding(height: number) {
	if (!scrollStyle) return;
	if (measuredHeight === height) return;
	measuredHeight = height;

	if (!ownsScrollPadding()) {
		previousPadding = scrollStyle.getPropertyValue(paddingProperty);
		previousPaddingPriority = scrollStyle.getPropertyPriority(paddingProperty);
	}
	scrollStyle.setProperty(paddingProperty, `${height + anchorGap}px`);
	appliedPadding = scrollStyle.getPropertyValue(paddingProperty);
}

function ownsScrollPadding() {
	return scrollStyle && scrollStyle.getPropertyValue(paddingProperty) === appliedPadding
		&& scrollStyle.getPropertyPriority(paddingProperty) === '';
}

const {resume: scheduleLayout} = useRafFn(syncLayout, {immediate: false, once: true, window: view ?? undefined});

watch(headerHeight, height => {
	host?.style.setProperty(headerProperty, `${height}px`);
	scheduleLayout();
}, {immediate: true, flush: 'post'});
useEventListener(view, ['scroll', 'resize'], scheduleLayout, {passive: true});
useEventListener(host, 'click', selectOnClick);
useResizeObserver(host, scheduleLayout, {box: 'border-box'});
function isNavigationButton(node: Node | null): node is HTMLElement {
	return node instanceof HTMLElement && node.localName === 'coral-button';
}

function affectsItems({type, target, addedNodes, removedNodes}: MutationRecord) {
	if (type === 'attributes') {
		return target instanceof HTMLAnchorElement
			&& isNavigationButton(target.parentElement) && target.parentElement?.parentElement === host;
	}
	if (target === host) {
		return [...addedNodes, ...removedNodes].some(isNavigationButton);
	}
	return isNavigationButton(target) && target.parentElement === host
		&& [...addedNodes, ...removedNodes].some(node => node instanceof HTMLAnchorElement);
}

useMutationObserver(host, records => {
	if (!records.some(affectsItems)) return;
	syncItems();
	scheduleLayout();
}, {childList: true, subtree: true, attributes: true, attributeFilter: ['href']});
// The immediate headerHeight watcher schedules layout after the buttons mount.
onMounted(syncItems);
onBeforeUnmount(() => {
	host?.style.setProperty(headerProperty, previousHeaderHeight, previousHeaderPriority);
	spacer?.remove();
	host?.classList.remove(...fixedClasses);
	if (scrollStyle && ownsScrollPadding()) {
		scrollStyle.setProperty(paddingProperty, previousPadding, previousPaddingPriority);
	}
});
</script>

<template>
	<nav
			ref="panel"
			:aria-label="label"
			class="page-nav"
			:class="{dark: theme === 'dark'}"
	>
		<slot/>
	</nav>
</template>


<style lang="less" src="./CoralPageNav.less"></style>
