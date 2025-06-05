import {
    computed,
    type ComputedRef,
    inject,
    onMounted,
    onUnmounted,
    provide,
    type Reactive,
    type Ref,
    ref,
    shallowRef,
    useHost
} from "vue";
import {
    get,
    type MaybeElementRef,
    set,
    useElementSize,
    useMutationObserver,
    usePreferredDark,
    useRafFn,
    whenever
} from "@vueuse/core";
import { layoutBreakpoints, type LayoutKey } from "./types.ts";
import { commonThemeKey } from "./inject-keys.ts";

const systemPreferredDark = usePreferredDark();
const uiPreferredDark = useElementClassObserver(document.documentElement, 'dark');

let _svgFilterCount: number = 0;
const _svgFilterMap = new WeakMap();
export const svgFilters = {
    get count() {
        return _svgFilterCount;
    },
    set count(v:number) {
        _svgFilterCount = v;
    }
};

export function makeSvgFilterId(container: DocumentFragment) {
    let id = _svgFilterMap.get(container);
    if (!id) {
        id = `filter-${ svgFilters.count++ }`;
        _svgFilterMap.set(container, id);
    }
    return id;
}

export function useCommonTheme(componentProps: Reactive<any>) {
    let theme: ComputedRef<string> | string | null = inject(commonThemeKey, null);
    if (!theme) {
        theme = computed(() => {
            let theme: string;
            if (componentProps.theme === 'inherit') {
                theme = get(uiPreferredDark) ? 'dark' : 'light';
            } else {
                theme = componentProps.theme === 'system' ? (get(systemPreferredDark) ? 'dark' : 'light') : componentProps.theme;
            }
            return theme;
        });
        provide(commonThemeKey, theme);
    }
    return theme;
}

export function useElementClassObserver(el: HTMLElement, klass: string): Ref<boolean> {
    const hasKlass = ref();
    useMutationObserver(el, (list) => {
        for (const mutation of list) {
            if (mutation.type === 'attributes') {
                set(hasKlass, get(el).classList.contains(klass));
            }
        }
    }, { attributeFilter: ['class'] });
    return hasKlass;
}

export function useHostElement() {
    const host = shallowRef();
    onMounted(() => set(host, useHost()));
    onUnmounted(() => set(host, null));
    return host;
}

export function iconUrlByName(name: string | undefined | null): string {
    return name ? `url(https://b2ccdn.coral.ru/content/lib/corallium/icons/${ name }.svg)` : 'none';
}

export function makeGetter(obj: any, prop: string) {
    return ():any => !!obj && !!prop ? (obj.getPropertyValue ? obj.getPropertyValue(prop) : obj[prop]) : null;
}

export function useRafMonitor(getter: CallableFunction, fps?: number) {
    const trackedValue = ref(getter());
    const { pause, resume } = useRafFn(() => {
        set(trackedValue, getter());
    }, { immediate: true, fpsLimit: fps });
    return { trackedValue, pause, resume }
}

export function useHostChildren() {
    const host = useHostElement();
    const children = shallowRef<HTMLElement[]>([]);
    return computed(() => {
        if (get(host)) {
            useMutationObserver(host, (mutations) => {
                for (const mutation of mutations) {
                    if (mutation.type === 'childList') {
                        set(children, [...get(host).children]);
                    }
                }
            }, { childList: true });
            set(children, [...get(host).children]);
        }
        return get(children);
    });
}

export function useSlottedContent() {
    const hostChildren = useHostChildren();
    return computed(() => {
        const slots:Record<string, HTMLElement[]> = {};
        for (const slottedEl of get(hostChildren)) {
            const target_slot = slottedEl.getAttribute('slot') ?? 'default';
            slots[target_slot] ||= [];
            slots[target_slot].push(slottedEl);
        }
        return slots;
    });
}

// export function useLayoutBreakpoints(breaks = layoutBreakpoints) {
//     const breakpoints = useBreakpoints(breaks, { strategy: 'min-width' });
//     return { activeLayout: breakpoints.active() }
// }

export function useContainerLayout(container:MaybeElementRef, breaks = layoutBreakpoints) {
    const { width } = useElementSize(container);
    return computed(() => {
        const activeLayout = Object.keys(breaks).reverse().find(k => {
            return get(width) >= breaks[k as LayoutKey];
        });
        return activeLayout;
    });
}


export function applyNamedAttribute(el: Element, attrName: string, value: string) {
    value ? el.setAttribute(attrName, value) : el.removeAttribute(attrName);
}

export function getOptionalAttrs(el: Element, attr_or_list: string | string[], defaults_to?: string): string | null {
    const attrs = Array.isArray(attr_or_list) ? attr_or_list : [attr_or_list];
    return attrs.reduce((value: string | null, attr) => {
        return value ? value : el?.getAttribute(attr);
    }, null) ?? (defaults_to ?? null);
}

export function useOptionalAttrOf(elRef: Ref | ComputedRef, attr_or_list: string | string[], defaults_to?: string): Ref<string | null | undefined> {
    const attrs = Array.isArray(attr_or_list) ? attr_or_list : [attr_or_list];
    const attrRef = ref(defaults_to);
    whenever(elRef, (el) => {
        set(attrRef, getOptionalAttrs(el, attrs, defaults_to));
        useMutationObserver(el, () => {
            set(attrRef, getOptionalAttrs(el, attrs, defaults_to));
        }, { attributeFilter: attrs });
    }, { immediate: true });
    return attrRef;
}

export function compute(src: string, fallback?: number) {
    try {
        return Function(`'use strict'; return (${ src })`)();
    } catch (ex) {
        return fallback;
    }
}

export function domRectsIntersectionArea(r1:DOMRect, r2:DOMRect) {
    const left = Math.max(r1.left, r2.left);
    const right = Math.min(r1.right, r2.right);
    const top = Math.max(r1.top, r2.top);
    const bottom = Math.min(r1.bottom, r2.bottom);
    return (left < right && top < bottom) ? (right - left) * (bottom - top) : 0.0;
}