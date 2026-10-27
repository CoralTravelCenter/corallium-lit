<script setup lang="ts">
import { computed, nextTick, shallowRef, useTemplateRef, watch, watchEffect } from "vue";
import {
    domRectsIntersectionArea,
    useCommonTheme,
    useContainerLayout,
    useRafMonitor,
    useSlottedContent
} from "../../../common/useful.ts";
import { get, set, useElementSize, useScroll, whenever } from "@vueuse/core";
import { color_text_dark__dark, color_text_dark__light, padding_l_g } from "../../styling/figma-vars";
import {
    type CollectionItemsLayout,
    type CollectionOverflow,
    type ContinuousPagerState,
    type PagerScale,
    validLayoutKeys
} from "../../../common/types.ts";
import { type Themed, themedDefaults } from "../../../common/component-props.ts";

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
        let columns: string | number, behaviour: string;
        [columns, behaviour] = (layout_specs.at(idx) ?? layout_specs.at(-1) ?? '1').trim().split(/\s+/);
        if (Number(columns)) {
            [columns, behaviour] = [Number(columns), behaviour ?? 'auto'];
        } else {
            [columns, behaviour] = [Number(behaviour), columns];
        }
        config[key] = { columns, behaviour };
    });
    return config;
});
// const overflowConfig = computed(() => props.overflow || overflowDefault);
const overflowConfig = computed(() => props.overflow);

const theme = useCommonTheme(props);
const isDarkTheme = computed(() => get(theme) === 'dark');

const slotted = useSlottedContent();

const textColor = computed(() => {
    return get(isDarkTheme) ? color_text_dark__dark : color_text_dark__light;
});

watchEffect(() => {
    if (props.itemsTrait) {
        for (const el of (get(slotted)?.default ?? [])) {
            el.setAttribute('trait', props.itemsTrait);
        }
    }
    if (props.itemsLayout) {
        for (const [idx, el] of (get(slotted)?.default ?? []).entries()) {
            if (props.itemsLayout === 'alternate') {
                el.setAttribute('layout', idx & 1 ? 'alt' : 'normal');
            } else {
                el.setAttribute('layout', props.itemsLayout);
            }
        }
    }
});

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
const { x: itemsContainerScrollX } = useScroll($itemsContainer, { behavior: 'smooth' });
const { width: itemsContainerWidth } = useElementSize($itemsContainer);

// const itemsCount = computed(() => (get(slotted)?.default ?? []).length);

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

const continuousPagerState = computed<ContinuousPagerState>(() => {
    let visibleFraction = 0.0, shiftFraction = 0.0;
    try {
        visibleFraction = get(itemsContainerWidth) / get(itemsContainerScrollWidth);
        shiftFraction = get(itemsContainerScrollX) / get(itemsContainerScrollWidth);
    } catch {
        visibleFraction = 0.0;
        shiftFraction = 0.0;
    }
    return {
        visibleFraction,
        shiftFraction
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
            return domRectsIntersectionArea(elRect, icRect) / (elRect.width * elRect.height);
        }));
    } else {
        set(discretePagerState, []);
    }
});

function step(e: CustomEvent) {
    const [direction] = e.detail;
    const stepDistance = get(itemsEls)?.at(0)?.clientWidth ?? 0;
    if (direction === 'prev') {
        itemsContainerScrollX.value -= stepDistance;
    } else if (direction === 'next') {
        itemsContainerScrollX.value += stepDistance;
    }
}

function select(e: CustomEvent) {
    const [idx] = e.detail;
    itemsContainerScrollX.value = (get(itemsEls)?.at(idx) as HTMLElement).offsetLeft!;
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
                     :items-state="discretePagerState"
                     :scroll-state="continuousPagerState"
                     @step="step"
                     @select="select"></coral-pager>
    </div>
</div>
</template>

<style lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";
@import "../../styling/typography";

:host {
    display: contents;
}

.container {
    container-type: inline-size;
}

.coral-collection {
    display: flex;
    flex-direction: column;
    gap: @padding-x-l;
}

.items-container {
    overflow: auto;
    gap: @padding-l-g;

    scroll-snap-type: x mandatory;
    &::-webkit-scrollbar {
        display: none;
    }

}

::slotted([slot='heading']) {
    .reset-mp();
    .heading-2();
    color: v-bind(textColor);
    transition: color .4s;
}

::slotted(:not([slot])) {
    scroll-snap-align: start;
}

</style>
