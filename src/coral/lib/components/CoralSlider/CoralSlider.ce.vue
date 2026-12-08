<script lang="ts">
const slideSlots = new WeakMap<HTMLElement, { owner: HTMLElement; original: string | null }>();
const sliderInstances = new WeakMap<HTMLElement, {
    next: () => void;
    prev: () => void;
    select: (index: number) => void;
}>();
</script>

<script setup lang="ts">
import { useDefaultAttributes } from "../../../../common/useDefaultAttributes.ts";
import EmblaCarousel, { type EmblaCarouselType, type EmblaOptionsType } from "embla-carousel";
import { computed, nextTick, onBeforeUnmount, onMounted, onUnmounted, shallowRef, useTemplateRef, watch } from "vue";
import { get, set, useMutationObserver, useEventListener, usePreferredReducedMotion } from "@vueuse/core";
import { type Themed, themedDefaults } from "../../../../common/component-props.ts";
import { type ContinuousPagerState, type PagerScale, validLayoutKeys } from "../../../../common/types.ts";
import { useCommonTheme, useContainerLayout, useHostElement } from "../../../../common/useful.ts";

defineOptions({ inheritAttrs: false });

interface Props extends Themed {
    slides?: string;
    gap?: string;
    loop?: boolean;
    align?: 'start' | 'center' | 'end';
    nav?: 'on' | 'off';
    prevButton?: string;
    nextButton?: string;
    pagerScale?: PagerScale;
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    slides: '1 / 2 / 3 / 4 / 4',
    gap: '24px',
    loop: false,
    align: 'start',
    nav: 'on',
    pagerScale: 'discrete'
});

const emit = defineEmits<{ change: [payload: { index: number }] }>();
const $host = useHostElement();
const host = get($host);
let disposed = false;
let lastReportedIndex = 0;
const $container = useTemplateRef('container');
const $viewport = useTemplateRef('viewport');
const $track = useTemplateRef('track');

const theme = useCommonTheme(props);
const reducedMotion = usePreferredReducedMotion();
let keyboardInput = false;
useEventListener(document, 'keydown', () => { keyboardInput = true; }, { capture: true });
useEventListener(document, 'pointerdown', () => { keyboardInput = false; }, { capture: true });
const currentLayout = useContainerLayout($container);

const slidesConfig = computed(() => {
    const specs = (props.slides || '1').split(/\s*[\/,]\s*/);
    const config: Record<(typeof validLayoutKeys)[number], number> = {
        phone: 1,
        tablet: 1,
        note: 1,
        desktop: 1,
        wide: 1
    };

    validLayoutKeys.forEach((key, idx) => {
        const rawValue = specs.at(idx) ?? specs.at(-1) ?? '1';
        const value = Number(rawValue.trim());
        config[key] = Number.isFinite(value) ? Math.max(1, value) : 1;
    });

    return config;
});

function isLayoutKey(value: string): value is (typeof validLayoutKeys)[number] {
    return validLayoutKeys.some(key => key === value);
}

const slidesPerView = computed(() => {
    const layout = currentLayout.value;
    return layout && isLayoutKey(layout) ? slidesConfig.value[layout] : 1;
});

const slideBasis = computed(() => {
    const columns = slidesPerView.value;
    if (columns <= 1) {
        return '100%';
    }
    const gaps = Math.ceil(columns) - 1;
    return `calc((100% - (${ props.gap } * ${ gaps })) / ${ columns })`;
});

interface SlideRecord {
    element: HTMLElement;
    slotName: string;
}

const slideRecords = shallowRef<SlideRecord[]>([]);
const selectedIndex = shallowRef(0);
const snapCount = shallowRef(0);
const canScrollPrev = shallowRef(false);
const canScrollNext = shallowRef(false);
const viewportFraction = shallowRef(0);
const scrollProgress = shallowRef(0);

let embla: EmblaCarouselType | null = null;
let nextSlideId = 0;
let refreshing = false;
let refreshRequest = 0;
let selectedElement: HTMLElement | undefined;

const internalSlotNames = new WeakMap<HTMLElement, string>();

const isNavVisible = computed(() => props.nav === 'on' && snapCount.value > 1);
const isPagerVisible = computed(() => props.pagerScale !== 'off' && snapCount.value > 1);

const discretePagerState = computed(() => {
    return Array.from({ length: snapCount.value }, (_, idx) => idx === selectedIndex.value ? 1 : 0);
});

const continuousPagerState = computed<ContinuousPagerState>(() => {
    if (!snapCount.value) {
        return { visibleFraction: 0, shiftFraction: 0 };
    }

    const visibleFraction = viewportFraction.value;
    const maxShift = Math.max(0, 1 - visibleFraction);

    return {
        visibleFraction,
        shiftFraction: scrollProgress.value * maxShift
    };
});

function getEmblaOptions(): EmblaOptionsType {
    return {
        align: props.align,
        loop: props.loop,
        containScroll: props.loop ? undefined : 'trimSnaps',
        dragFree: false,
        // Embla attraction duration is unitless; keep its existing fast settling.
        duration: reducedMotion.value === 'reduce' ? 0 : 16,
        watchSlides: false,
        slidesToScroll: 1
    };
}

function syncSlideElements() {
    const host = get($host);
    if (!host) {
        return;
    }

    const elements = Array.from(host.children).filter(
        (node): node is HTMLElement => node instanceof HTMLElement && node.matches('coral-slide')
    );
    const activeElements = new Set(elements);

    for (const { element } of slideRecords.value) {
        if (!activeElements.has(element)) {
            restoreOriginalSlot(element);
        }
    }

    const records = elements.map((element) => {
        const slot = slideSlots.get(element);
        if (slot) {
            slot.owner = host;
        } else {
            slideSlots.set(element, { owner: host, original: element.getAttribute('slot') });
        }

        let slotName = internalSlotNames.get(element);
        if (!slotName) {
            slotName = `coral-slider-slide-${ nextSlideId++ }`;
            internalSlotNames.set(element, slotName);
        }

        element.slot = slotName;
        return { element, slotName };
    });

    set(slideRecords, records);
}

function restoreOriginalSlot(element: HTMLElement) {
    const slot = slideSlots.get(element);
    if (!slot || slot.owner !== host) return;
    const originalSlotName = slot.original;
    if (originalSlotName === null) {
        element.removeAttribute('slot');
    } else {
        element.setAttribute('slot', originalSlotName);
    }
    slideSlots.delete(element);
}

function updateEmblaState() {
    if (refreshing) return;
    if (!embla) {
        selectedIndex.value = 0;
        snapCount.value = 0;
        canScrollPrev.value = false;
        canScrollNext.value = false;
        viewportFraction.value = 0;
        scrollProgress.value = 0;
        selectedElement = undefined;
    } else {
        selectedIndex.value = embla.selectedScrollSnap();
        snapCount.value = embla.scrollSnapList().length;
        canScrollPrev.value = embla.canScrollPrev();
        canScrollNext.value = embla.canScrollNext();
        scrollProgress.value = embla.scrollProgress();
        const slideIndex = embla.internalEngine().slideRegistry[selectedIndex.value]?.[0];
        selectedElement = slideIndex === undefined ? undefined : slideRecords.value[slideIndex]?.element;
    }
    if (selectedIndex.value !== lastReportedIndex) {
        lastReportedIndex = selectedIndex.value;
        emit('change', { index: selectedIndex.value });
    }
}

function updateEmblaMetrics() {
    const viewport = get($viewport);
    const track = get($track);
    viewportFraction.value = viewport && track
        ? Math.min(1, viewport.clientWidth / Math.max(track.scrollWidth, 1))
        : 0;
    updateEmblaState();
}

function destroyEmbla() {
    embla?.destroy();
    embla = null;
    updateEmblaState();
}

function initEmbla(previousIndex: number, previousElement: HTMLElement | undefined) {
    const viewport = get($viewport);
    const track = get($track);
    if (!viewport || !track || !slideRecords.value.length) {
        destroyEmbla();
        return;
    }

    refreshing = true;
    const options = { ...getEmblaOptions(), container: track };
    if (embla) {
        embla.reInit(options);
    } else {
        embla = EmblaCarousel(viewport, options);
        embla.on('reInit', updateEmblaMetrics);
        embla.on('select', updateEmblaState);
        embla.on('scroll', updateEmblaState);
        embla.on('settle', updateEmblaState);
    }
    const slideIndex = slideRecords.value.findIndex(record => record.element === previousElement);
    const matchingSnap = slideIndex < 0 ? -1
        : embla.internalEngine().slideRegistry.findIndex(indices => indices.includes(slideIndex));
    const index = matchingSnap < 0 ? previousIndex : matchingSnap;
    embla.scrollTo(Math.max(0, Math.min(index, embla.scrollSnapList().length - 1)), true);
    refreshing = false;
    updateEmblaMetrics();
}

async function refreshSlider() {
    const request = ++refreshRequest;
    const previousIndex = selectedIndex.value;
    const previousElement = selectedElement;
    syncSlideElements();
    await nextTick();
    if (!disposed && request === refreshRequest) initEmbla(previousIndex, previousElement);
}

function scrollPrev() {
    if (!disposed && embla?.canScrollPrev()) embla.scrollPrev(keyboardInput || reducedMotion.value === 'reduce');
}

function scrollNext() {
    if (!disposed && embla?.canScrollNext()) embla.scrollNext(keyboardInput || reducedMotion.value === 'reduce');
}

type NavigationDirection = 'prev' | 'next';
interface ExternalButtonBinding {
    selector: string;
    disabledBySlider: boolean;
    element: HTMLElement;
    onClick: () => void;
}
const externalButtons = new Map<NavigationDirection, ExternalButtonBinding>();

function releaseExternalButton(direction: NavigationDirection) {
    const binding = externalButtons.get(direction);
    if (!binding) return;
    binding.element.removeEventListener('click', binding.onClick);
    externalButtons.delete(direction);
}

const syncExternalDefaults = useDefaultAttributes();
function syncExternalButtonState() {
    const previouslyEnabled = new Set([...externalButtons.values()].filter(binding => !binding.element.hasAttribute('disabled')));
    syncExternalDefaults([...externalButtons].map(([direction, { element }]) => ({
        element,
        attributes: { disabled: (direction === 'prev' ? canScrollPrev.value : canScrollNext.value) ? null : '' }
    })));
    for (const binding of externalButtons.values()) {
        binding.disabledBySlider = binding.element.hasAttribute('disabled')
            && (binding.disabledBySlider || (previouslyEnabled.has(binding) && !binding.element.matches(binding.selector)));
    }
}

function syncExternalButtons() {
    const document = get($host)?.ownerDocument;
    const findButton = (direction: NavigationDirection) => {
        const selector = direction === 'prev' ? props.prevButton : props.nextButton;
        const binding = externalButtons.get(direction);
        // Our disabled state can temporarily exclude this button from its selector.
        if (binding?.disabledBySlider && binding.selector === selector && binding.element.isConnected
            && binding.element.ownerDocument === document && binding.element.hasAttribute('disabled')) return binding.element;
        if (!document || !selector?.trim()) return null;
        try {
            const element = document.querySelector(selector);
            return element instanceof HTMLElement && element.matches('coral-nav-button') ? element : null;
        } catch {
            return null;
        }
    };
    const prev = findButton('prev');
    const next = findButton('next');
    const targets: Record<NavigationDirection, HTMLElement | null> = {
        prev: prev === next ? null : prev,
        next: prev === next ? null : next
    };

    // Release both old bindings first, including when the two selectors swap.
    for (const direction of ['prev', 'next'] as const) {
        if (externalButtons.get(direction)?.element !== targets[direction]) releaseExternalButton(direction);
    }
    for (const direction of ['prev', 'next'] as const) {
        const element = targets[direction];
        if (!element) continue;
        const selector = (direction === 'prev' ? props.prevButton : props.nextButton)!;
        const existing = externalButtons.get(direction);
        if (existing) {
            existing.selector = selector;
            continue;
        }
        const onClick = () => {
            if (element.hasAttribute('disabled') || !(direction === 'prev' ? canScrollPrev.value : canScrollNext.value)) return;
            if (direction === 'prev') scrollPrev();
            else scrollNext();
        };
        externalButtons.set(direction, { element, onClick, selector, disabledBySlider: false });
        element.addEventListener('click', onClick);
    }
    syncExternalButtonState();
}

watch([() => props.prevButton, () => props.nextButton], (selectors, _, onCleanup) => {
    syncExternalButtons();
    const root = get($host)?.ownerDocument.documentElement;
    const activeSelectors = selectors.map(selector => selector?.trim()).filter(Boolean) as string[];
    if (!root || !activeSelectors.length) return;

    // Arbitrary CSS selectors may depend on any ancestor or sibling attribute.
    const idsOnly = activeSelectors.every(selector => /^#[a-zA-Z_][\w-]*$/.test(selector));
    const containsButton = (node: Node) => node instanceof Element
        && (node.matches('coral-nav-button') || !!node.querySelector('coral-nav-button'));
    const observer = new MutationObserver(records => {
        if (!idsOnly || records.some(record => record.type === 'attributes'
            ? true
            : [...record.addedNodes, ...record.removedNodes].some(containsButton))) {
            syncExternalButtons();
        }
    });
    observer.observe(root, {
        childList: true,
        subtree: true,
        attributes: true,
        ...(idsOnly ? { attributeFilter: ['id'] } : {})
    });
    onCleanup(() => observer.disconnect());
}, { immediate: true, flush: 'post' });
watch([canScrollPrev, canScrollNext], syncExternalButtonState);

function select(index: number) {
    if (disposed || !embla || !Number.isInteger(index) || index < 0 || index >= embla.scrollSnapList().length) return;
    embla.scrollTo(index, keyboardInput || reducedMotion.value === 'reduce');
}

function selectSlide(event: Event) {
    const [index] = (event as CustomEvent<[number]>).detail ?? [];
    select(index);
}

const methods = { next: scrollNext, prev: scrollPrev, select };
if (host) sliderInstances.set(host, methods);
defineExpose({
    next: () => host && sliderInstances.get(host)?.next(),
    prev: () => host && sliderInstances.get(host)?.prev(),
    select: (index: number) => host && sliderInstances.get(host)?.select(index)
});
onBeforeUnmount(() => {
    disposed = true;
    if (host && sliderInstances.get(host) === methods) sliderInstances.delete(host);
});

onMounted(refreshSlider);
useMutationObserver($host, refreshSlider, { childList: true });

watch([
    () => props.align,
    () => props.loop,
    () => props.gap,
    () => props.slides,
    currentLayout,
    reducedMotion
], () => {
    void refreshSlider();
});

onUnmounted(() => {
    releaseExternalButton('prev');
    releaseExternalButton('next');
    destroyEmbla();
    for (const { element } of slideRecords.value) {
        restoreOriginalSlot(element);
    }
});
</script>

<template>
<div ref="container" class="container" part="container">
    <div class="coral-slider" part="base">
        <coral-nav-button
            v-if="isNavVisible"
            class="nav"
            part="nav nav-prev"
            exportparts="button:nav-button, button:nav-prev-button"
            preset="left"
            label="Предыдущий слайд"
            :theme="theme"
            :disabled="!canScrollPrev"
            @click="scrollPrev"
        ></coral-nav-button>

        <div ref="viewport" class="viewport" part="viewport">
            <div ref="track" class="track" part="track">
                <div
                    v-for="slide in slideRecords"
                    :key="slide.slotName"
                    class="slide"
                    part="slide"
                >
                    <slot :name="slide.slotName"></slot>
                </div>
            </div>
        </div>

        <coral-nav-button
            v-if="isNavVisible"
            class="nav"
            part="nav nav-next"
            exportparts="button:nav-button, button:nav-next-button"
            preset="right"
            label="Следующий слайд"
            :theme="theme"
            :disabled="!canScrollNext"
            @click="scrollNext"
        ></coral-nav-button>
    </div>

    <coral-pager
        v-if="isPagerVisible"
        part="pager"
        exportparts="base:pager-base, scale:pager-scale, discrete-scale:pager-discrete-scale, continuous-scale:pager-continuous-scale, track:pager-track, dot:pager-dot, active-dot:pager-active-dot, thumb:pager-thumb"
        :theme="theme"
        :scale="pagerScale"
        shifters="off"
        :items-state="discretePagerState"
        :scroll-state="continuousPagerState"
        @select="selectSlide"
    ></coral-pager>
</div>
</template>

<style lang="less" src="./CoralSlider.less"></style>

<style lang="less">
:host {
    --coral-slider-props-gap: v-bind('props.gap');
    --coral-slider-slide-basis: v-bind(slideBasis);
}
</style>
