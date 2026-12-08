<script setup lang="ts">
import { useHorizontalItemScroll } from "../../../../common/useHorizontalItemScroll.ts";
import { useDefaultAttributes } from "../../../../common/useDefaultAttributes.ts";
import { computed, nextTick, shallowRef, useTemplateRef, watch, watchEffect } from "vue";
import {
    domRectsIntersectionArea,
    useCommonTheme,
    useContainerLayout,
    useRafMonitor,
    useSlottedContent
} from "../../../../common/useful.ts";
import { get, set, useElementSize, useScroll, useEventListener, usePreferredReducedMotion, whenever } from "@vueuse/core";
import { color_text_dark__dark, color_text_dark__light, padding_l_g } from "../../../styling/figma-vars";
import {
    type CollectionItemsLayout,
    type CollectionOverflow,
    type ContinuousPagerState,
    type PagerScale,
    validLayoutKeys
} from "../../../../common/types.ts";
import { type Themed, themedDefaults } from "../../../../common/component-props.ts";

interface Props extends Themed {
    layout?: string;
    overflow?: CollectionOverflow;
    itemsTrait?: string;
    itemsLayout?: CollectionItemsLayout;
    pagerScale?: PagerScale;
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    overflow: 'wrap',
    pagerScale: 'discrete'
});

type ColumnsConfig = {
    columns: number;
    behaviour: string;
}

const layoutDefault = '1 strict / 2 auto / 3 auto / 4 auto / 4 auto';
const layoutConfig = computed(() => {
    const layout_specs = (props.layout || layoutDefault).split(/\s*[\/,]\s*/);
    const config: Record<string, ColumnsConfig> = {};
    validLayoutKeys.forEach((key, idx) => {
        const tokens = (layout_specs.at(idx) ?? layout_specs.at(-1) ?? '1').trim().split(/\s+/);
        const behaviourFirst = tokens[0] === 'auto' || tokens[0] === 'strict';
        const value = Number(tokens[behaviourFirst ? 1 : 0]);
        const columns = Number.isFinite(value) && value > 0 ? value : 1;
        const behaviour = tokens[behaviourFirst ? 0 : 1] === 'strict' ? 'strict' : 'auto';
        config[key] = { columns, behaviour };
    });
    return config;
});
const overflowConfig = computed(() => props.overflow);

const theme = useCommonTheme(props);
const isDarkTheme = computed(() => get(theme) === 'dark');

const slotted = useSlottedContent();

const textColor = computed(() => {
    return get(isDarkTheme) ? color_text_dark__dark : color_text_dark__light;
});

const syncItemDefaults = useDefaultAttributes();
watchEffect(() => syncItemDefaults((get(slotted)?.default ?? []).map((element, index) => ({
    element,
    attributes: {
        trait: props.itemsTrait || null,
        layout: props.itemsLayout === 'alternate' ? (index & 1 ? 'alt' : 'normal') : props.itemsLayout || null
    }
}))));

const $container = useTemplateRef('container');
const currentLayout = useContainerLayout($container);

const itemsContainerStyle = computed(() => {
    const isGrid = get(overflowConfig) === 'wrap';
    const style: Record<string, string> = {
        display: (<Record<CollectionOverflow, string>>{ wrap: 'grid', scroll: 'grid' })[get(overflowConfig)]!
    }
    const columnsConfig = get(layoutConfig)[get(currentLayout)!];
    if (isGrid) {
        style.gridTemplateColumns = `repeat(auto-fit, minmax(calc(100% / ${ columnsConfig.columns + 1 } + 1px), ${ columnsConfig.behaviour === 'auto' ? 'auto' : `${ 1/columnsConfig.columns }fr` }))`;
    } else {
        const grid_gap = padding_l_g;
        style.gridAutoColumns = `calc((100% - ${ grid_gap } * ${ columnsConfig.columns - 1 }) / ${ columnsConfig.columns })`;
        style.gridAutoFlow = 'column';
    }
    return style;
});

const $itemsContainer = useTemplateRef('items-container');
const reducedMotion = usePreferredReducedMotion();
const keyboardInput = shallowRef(false);
useEventListener(document, 'keydown', () => { keyboardInput.value = true; }, { capture: true });
useEventListener(document, 'pointerdown', () => { keyboardInput.value = false; }, { capture: true });
const { x: itemsContainerScrollX } = useScroll($itemsContainer, {
    behavior: computed(() => keyboardInput.value || reducedMotion.value === 'reduce' ? 'auto' : 'smooth')
});
const { width: itemsContainerWidth } = useElementSize($itemsContainer);

const itemsEls = shallowRef<HTMLElement[]>([]);
watch(() => get(slotted)?.default, async (slottedDefault) => {
    await nextTick();
    set(itemsEls, slottedDefault ?? []);
}, { immediate: true });

const { trackedValue: itemsContainerScrollWidth, pause: pauseScrollWidthMonitor, resume: resumeScrollWidthMonitor } = useRafMonitor(() => {
    return get($itemsContainer)?.scrollWidth;
}, 20);

watchEffect(() => {
    get(overflowConfig) === 'scroll' ? resumeScrollWidthMonitor() : pauseScrollWidthMonitor();
});

const hasPager = computed(() => {
    return get(overflowConfig) === 'scroll' && get(itemsContainerScrollWidth) > get(itemsContainerWidth);
});

whenever(hasPager, () => itemsContainerScrollX.value = 0.0);

const shiftDisabled = computed(() => {
    const offset = Math.abs(get(itemsContainerScrollX));
    const maxOffset = (get(itemsContainerScrollWidth) ?? 0) - get(itemsContainerWidth);
    return { prev: offset <= 1, next: maxOffset - offset <= 1 };
});

const continuousPagerState = computed<ContinuousPagerState>(() => {
    const width = get(itemsContainerScrollWidth) ?? 0;
    return {
        visibleFraction: width > 0 ? Math.min(1, get(itemsContainerWidth) / width) : 0,
        shiftFraction: width > 0 ? get(itemsContainerScrollX) / width : 0
    };
});

const discretePagerState = shallowRef<number[]>([]);
watch([itemsEls, itemsContainerWidth, itemsContainerScrollX, layoutConfig, overflowConfig], async ([items]) => {
    const ic = get($itemsContainer);
    if (ic) {
        await nextTick();
        const icRect = ic.getBoundingClientRect();
        set(discretePagerState, items.map(el => {
            const elRect = el.getBoundingClientRect();
            const area = elRect.width * elRect.height;
            return area > 0 ? domRectsIntersectionArea(elRect, icRect) / area : 0;
        }));
    } else {
        set(discretePagerState, []);
    }
});

const scrollToItem = useHorizontalItemScroll();
function scrollToCollectionItem(item: HTMLElement) {
    const container = get($itemsContainer);
    if (container) scrollToItem(container, item, { immediate: keyboardInput.value });
}

function step(e: CustomEvent) {
    const [direction] = e.detail ?? [];
    const container = get($itemsContainer);
    if (!container || (direction !== 'prev' && direction !== 'next')) return;
    const rect = container.getBoundingClientRect();
    const style = getComputedStyle(container);
    const rtl = style.direction === 'rtl';
    const edge = rtl ? rect.right - (parseFloat(style.paddingRight) || 0)
        : rect.left + (parseFloat(style.paddingLeft) || 0);
    const items = get(itemsEls);
    const relativeStart = (item: HTMLElement) => {
        const itemRect = item.getBoundingClientRect();
        return rtl ? edge - itemRect.right : itemRect.left - edge;
    };
    const item = direction === 'next' ? items.find(item => relativeStart(item) > 1)
        : [...items].reverse().find(item => relativeStart(item) < -1);
    if (item) scrollToCollectionItem(item);
}

function select(e: CustomEvent) {
    const [index] = e.detail ?? [];
    if (!Number.isInteger(index) || index < 0) return;
    const item = get(itemsEls)[index];
    if (item) scrollToCollectionItem(item);
}

</script>

<template>
<div ref="container" class="container" part="container">
    <div class="coral-collection" part="root base" role="region" aria-label="Коллекция">
        <slot name="heading" part="heading" v-if="slotted.heading"></slot>
        <div ref="items-container" class="items-container" part="items" aria-label="Элементы коллекции" :style="itemsContainerStyle">
            <slot></slot>
        </div>
        <coral-pager v-if="hasPager" :scale="pagerScale"
                     part="pager"
                     exportparts="base:pager-base, scale:pager-scale, discrete-scale:pager-discrete-scale, continuous-scale:pager-continuous-scale, track:pager-track, dot:pager-dot, active-dot:pager-active-dot, thumb:pager-thumb, shift-button:pager-shift-button, shift-prev-button:pager-shift-prev-button, shift-next-button:pager-shift-next-button"
                     :shift-disabled="shiftDisabled"
                     :items-state="discretePagerState"
                     :scroll-state="continuousPagerState"
                     @step="step"
                     @select="select"></coral-pager>
    </div>
</div>
</template>

<style lang="less" src="./CoralCollection.less"></style>

<style lang="less">
:host {
    --coral-collection-text-color: v-bind(textColor);
}
</style>
