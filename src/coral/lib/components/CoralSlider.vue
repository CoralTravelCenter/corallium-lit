<script setup lang="ts">
import EmblaCarousel, { type EmblaCarouselType, type EmblaOptionsType } from "embla-carousel";
import { computed, nextTick, onMounted, onUnmounted, shallowRef, useTemplateRef, watch } from "vue";
import { get, set, whenever } from "@vueuse/core";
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
const $slot = useTemplateRef('slot');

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
        const value = Math.max(1, Number.parseInt(rawValue.trim(), 10) || 1);
        config[key] = value;
    });

    return config;
});

const slidesPerView = computed(() => {
    return slidesConfig.value[currentLayout.value ?? 'phone'] ?? 1;
});

const slideBasis = computed(() => {
    const columns = slidesPerView.value;
    if (columns <= 1) {
        return '100%';
    }
    return `calc((100% - (${ props.gap } * ${ columns - 1 })) / ${ columns })`;
});

const slideElements = shallowRef<HTMLElement[]>([]);
const selectedIndex = shallowRef(0);
const snapCount = shallowRef(0);
const canScrollPrev = shallowRef(false);
const canScrollNext = shallowRef(false);

let embla: EmblaCarouselType | null = null;
let hostObserver: MutationObserver | null = null;

const isNavVisible = computed(() => props.nav === 'on' && snapCount.value > 1);
const isPagerVisible = computed(() => props.pagerScale !== 'off' && snapCount.value > 1);

const discretePagerState = computed(() => {
    return Array.from({ length: snapCount.value }, (_, idx) => idx === selectedIndex.value ? 1 : 0);
});

const continuousPagerState = computed<ContinuousPagerState>(() => {
    const viewport = get($viewport);
    const track = get($track);
    if (!viewport || !track || !snapCount.value) {
        return { visibleFraction: 0, shiftFraction: 0 };
    }

    const visibleFraction = Math.min(1, viewport.clientWidth / Math.max(track.scrollWidth, 1));
    const maxShift = Math.max(0, 1 - visibleFraction);
    const progress = embla?.scrollProgress() ?? 0;

    return {
        visibleFraction,
        shiftFraction: progress * maxShift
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
    const slot = get($slot);
    const host = get($host);
    if (!slot || !host) {
        return;
    }

    const assignedSlides = slot.assignedElements().filter((node): node is HTMLElement => node instanceof HTMLElement);
    set(slideElements, assignedSlides);
}

function updateEmblaState() {
    if (!embla) {
        selectedIndex.value = 0;
        snapCount.value = 0;
        canScrollPrev.value = false;
        canScrollNext.value = false;
        return;
    }

    selectedIndex.value = embla.selectedScrollSnap();
    snapCount.value = embla.scrollSnapList().length;
    canScrollPrev.value = embla.canScrollPrev();
    canScrollNext.value = embla.canScrollNext();
}

function destroyEmbla() {
    embla?.destroy();
    embla = null;
    updateEmblaState();
}

function initEmbla() {
    const viewport = get($viewport);
    const track = get($track);
    if (!viewport || !track || !slideElements.value.length) {
        destroyEmbla();
        return;
    }

    destroyEmbla();
    embla = EmblaCarousel(viewport, {
        ...getEmblaOptions(),
        container: track,
        slides: slideElements.value
    });

    embla.on('init', updateEmblaState);
    embla.on('reInit', updateEmblaState);
    embla.on('select', updateEmblaState);
    embla.on('scroll', updateEmblaState);
    embla.on('settle', updateEmblaState);
    updateEmblaState();
}

async function refreshSlider() {
    await nextTick();
    syncSlideElements();
    initEmbla();
}

function scrollPrev() {
    embla?.scrollPrev();
}

function scrollNext() {
    embla?.scrollNext();
}

function selectSlide(idx: number) {
    embla?.scrollTo(idx);
}

onMounted(async () => {
    await refreshSlider();

    whenever($slot, (slot) => {
        slot.addEventListener('slotchange', () => {
            void refreshSlider();
        });
    }, { immediate: true });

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
    destroyEmbla();
});
</script>

<template>
<div ref="container" class="container" part="container">
    <div class="coral-slider" part="base">
        <button
            v-if="isNavVisible"
            class="nav prev"
            part="nav nav-prev"
            type="button"
            :disabled="!canScrollPrev"
            @click="scrollPrev"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M14 7L9 12L14 17" />
            </svg>
        </button>

        <div ref="viewport" class="viewport" part="viewport">
            <div ref="track" class="track" part="track">
                <slot ref="slot"></slot>
            </div>
        </div>

        <button
            v-if="isNavVisible"
            class="nav next"
            part="nav nav-next"
            type="button"
            :disabled="!canScrollNext"
            @click="scrollNext"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M14 7L9 12L14 17" />
            </svg>
        </button>
    </div>

    <coral-pager
        v-if="isPagerVisible"
        part="pager"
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
    gap: 24px;
}

.coral-slider {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 16px;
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

.track > * {
    min-width: 0;
}

.track slot {
    display: contents;
}

.track ::slotted(coral-slide) {
    flex: 0 0 v-bind(slideBasis);
    min-width: 0;
    height: 100%;
}

.nav {
    display: inline-grid;
    place-items: center;
    width: 50px;
    height: 50px;
    padding: 0;
    border-radius: 40px;
    border: 1px solid transparent;
    background: var(--white, #FFF);
    box-shadow: 0 10px 20px 0 rgba(0, 0, 0, 0.10);
    color: #535353;
    cursor: pointer;
    transition: border-color .2s ease, color .2s ease, opacity .2s ease;
}

.nav svg {
    display: block;
}

.nav path {
    stroke: currentColor;
    stroke-linejoin: round;
}

.nav.next svg {
    transform: rotate(180deg);
}

.nav:hover:not(:disabled) {
    border-color: #66d1ff;
    color: #66d1ff;
}

.nav:disabled {
    opacity: .45;
    cursor: default;
}

@container (max-width: 767px) {
    .coral-slider {
        grid-template-columns: minmax(0, 1fr);
    }

    .nav {
        display: none;
    }
}
</style>
