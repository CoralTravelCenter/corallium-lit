<script setup lang="ts">
import EmblaCarousel, { type EmblaCarouselType, type EmblaOptionsType } from "embla-carousel";
import { computed, nextTick, onMounted, onUnmounted, shallowRef, useTemplateRef, watch } from "vue";
import { get, set, useMutationObserver, whenever } from "@vueuse/core";
import { type Themed, themedDefaults } from "../../../common/component-props.ts";
import { type ContinuousPagerState, type PagerScale, validLayoutKeys } from "../../../common/types.ts";
import { useCommonTheme, useContainerLayout, useHostElement } from "../../../common/useful.ts";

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

const $host = useHostElement();
const $container = useTemplateRef('container');
const $viewport = useTemplateRef('viewport');
const $track = useTemplateRef('track');

const theme = useCommonTheme(props);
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
let hostObserver: MutationObserver | null = null;
let nextSlideId = 0;

const internalSlotNames = new WeakMap<HTMLElement, string>();
const originalSlotNames = new Map<HTMLElement, string | null>();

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
        duration: 16,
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

    for (const element of originalSlotNames.keys()) {
        if (!activeElements.has(element)) {
            restoreOriginalSlot(element);
        }
    }

    const records = elements.map((element) => {
        if (!originalSlotNames.has(element)) {
            originalSlotNames.set(element, element.getAttribute('slot'));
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
    const originalSlotName = originalSlotNames.get(element);
    if (originalSlotName === null) {
        element.removeAttribute('slot');
    } else if (originalSlotName !== undefined) {
        element.setAttribute('slot', originalSlotName);
    }
    originalSlotNames.delete(element);
}

function updateEmblaState() {
    if (!embla) {
        selectedIndex.value = 0;
        snapCount.value = 0;
        canScrollPrev.value = false;
        canScrollNext.value = false;
        viewportFraction.value = 0;
        scrollProgress.value = 0;
        return;
    }

    selectedIndex.value = embla.selectedScrollSnap();
    snapCount.value = embla.scrollSnapList().length;
    canScrollPrev.value = embla.canScrollPrev();
    canScrollNext.value = embla.canScrollNext();
    scrollProgress.value = embla.scrollProgress();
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

function initEmbla() {
    const viewport = get($viewport);
    const track = get($track);
    if (!viewport || !track || !slideRecords.value.length) {
        destroyEmbla();
        return;
    }

    destroyEmbla();
    embla = EmblaCarousel(viewport, {
        ...getEmblaOptions(),
        container: track
    });

    embla.on('init', updateEmblaMetrics);
    embla.on('reInit', updateEmblaMetrics);
    embla.on('select', updateEmblaState);
    embla.on('scroll', updateEmblaState);
    embla.on('settle', updateEmblaState);
    updateEmblaMetrics();
}

async function refreshSlider() {
    syncSlideElements();
    await nextTick();
    initEmbla();
}

function scrollPrev() {
    embla?.scrollPrev();
}

function scrollNext() {
    embla?.scrollNext();
}

type NavigationDirection = 'prev' | 'next';
interface ExternalButtonBinding {
    element: HTMLElement;
    originalDisabled: string | null;
    onClick: () => void;
}
const externalButtons = new Map<NavigationDirection, ExternalButtonBinding>();

function releaseExternalButton(direction: NavigationDirection) {
    const binding = externalButtons.get(direction);
    if (!binding) return;
    binding.element.removeEventListener('click', binding.onClick);
    if (binding.originalDisabled === null) binding.element.removeAttribute('disabled');
    else binding.element.setAttribute('disabled', binding.originalDisabled);
    externalButtons.delete(direction);
}

function syncExternalButtonState() {
    for (const [direction, { element }] of externalButtons) {
        const disabled = !(direction === 'prev' ? canScrollPrev.value : canScrollNext.value);
        if (element.hasAttribute('disabled') !== disabled) element.toggleAttribute('disabled', disabled);
    }
}

function syncExternalButtons() {
    const document = get($host)?.ownerDocument;
    const findButton = (selector: string | undefined) => {
        if (!document || !selector?.trim()) return null;
        try {
            const element = document.querySelector(selector);
            return element instanceof HTMLElement && element.matches('coral-nav-button') ? element : null;
        } catch {
            return null;
        }
    };
    const prev = findButton(props.prevButton);
    const next = findButton(props.nextButton);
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
        if (!element || externalButtons.has(direction)) continue;
        const onClick = () => {
            if (element.hasAttribute('disabled')) return;
            if (direction === 'prev') scrollPrev();
            else scrollNext();
        };
        externalButtons.set(direction, { element, originalDisabled: element.getAttribute('disabled'), onClick });
        element.addEventListener('click', onClick);
    }
    syncExternalButtonState();
}

watch([() => props.prevButton, () => props.nextButton], syncExternalButtons, { immediate: true, flush: 'post' });
watch([canScrollPrev, canScrollNext], syncExternalButtonState);
useMutationObserver(
    () => props.prevButton || props.nextButton ? get($host)?.ownerDocument.documentElement : null,
    syncExternalButtons,
    { childList: true, subtree: true, attributes: true }
);

function selectSlide(event: Event) {
    const [index] = (event as CustomEvent<[number]>).detail ?? [];
    if (typeof index === 'number') {
        embla?.scrollTo(index);
    }
}

onMounted(async () => {
    await refreshSlider();

    whenever($host, (host) => {
        hostObserver?.disconnect();
        hostObserver = new MutationObserver(() => {
            void refreshSlider();
        });
        hostObserver.observe(host, { childList: true });
    }, { immediate: true });
});

watch([
    () => props.align,
    () => props.loop,
    () => props.gap,
    () => props.slides,
    currentLayout
], () => {
    void refreshSlider();
});

onUnmounted(() => {
    hostObserver?.disconnect();
    releaseExternalButton('prev');
    releaseExternalButton('next');
    destroyEmbla();
    for (const element of originalSlotNames.keys()) {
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

<style lang="less">
:host {
    display: block;
}

.container {
    container-type: inline-size;
    display: grid;
    gap: 16px;
}

.coral-slider {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
}

.nav {
    position: absolute;
    top: 50%;
    z-index: 1;
    display: block;
    transform: translateY(-50%);
}

.nav[preset='left'] {
    left: -74px;
}

.nav[preset='right'] {
    right: -74px;
}

.viewport {
    min-width: 0;
    overflow: hidden;
}

.track {
    display: flex;
    align-items: stretch;
    gap: v-bind('props.gap');
}

.slide {
    display: flex;
    flex: 0 0 v-bind(slideBasis);
    min-width: 0;
}

.slide > slot {
    display: flex;
    flex: 1 1 auto;
    min-width: 0;
}

.slide > slot::slotted(coral-slide) {
    width: 100%;
}

@container (max-width: 767px) {
    .nav {
        display: none;
    }
}
</style>
