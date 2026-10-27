import {
    computed,
    type ComputedRef,
    effectScope,
    type EffectScope,
    inject,
    onMounted,
    onUnmounted,
    provide,
    type Reactive,
    type Ref,
    ref,
    shallowRef,
    useHost,
    watch
} from "vue";
import {
    get,
    type MaybeElementRef,
    set,
    useElementSize,
    useMutationObserver,
    usePreferredDark,
    useRafFn
} from "@vueuse/core";
import { layoutBreakpoints, type LayoutKey } from "./types.ts";
import { commonThemeKey } from "./inject-keys.ts";

const systemPreferredDark = usePreferredDark();
const siteTheme = ref(readSiteTheme());
useMutationObserver(document.documentElement, () => {
    siteTheme.value = readSiteTheme();
}, { attributeFilter: ['class', 'data-page-theme'] });

function readSiteTheme(): 'light' | 'dark' {
    const root = document.documentElement;
    const declaredTheme = root.getAttribute('data-page-theme');
    if (declaredTheme === 'light' || declaredTheme === 'dark') return declaredTheme;
    return root.classList.contains('dark') ? 'dark' : 'light';
}

let _svgFilterCount: number = 0;
const _svgFilterMap = new WeakMap<object, string>();
export const svgFilters = {
    get count() {
        return _svgFilterCount;
    },
    set count(v:number) {
        _svgFilterCount = v;
    }
};

export function makeSvgFilterId(container: object) {
    let id = _svgFilterMap.get(container);
    if (!id) {
        id = `filter-${ svgFilters.count++ }`;
        _svgFilterMap.set(container, id);
    }
    return id;
}

export function useCommonTheme(componentProps: Reactive<any>, inheritFromPage = false) {
    const inheritedTheme = inject<ComputedRef<string> | string | null>(commonThemeKey, null);
    const theme = computed(() => {
        const requestedTheme = componentProps.theme ?? 'inherit';
        if (requestedTheme === 'inherit') {
            return (!inheritFromPage ? get(inheritedTheme) : null) ?? get(siteTheme);
        }
        return requestedTheme === 'system' ? (get(systemPreferredDark) ? 'dark' : 'light') : requestedTheme;
    });
    provide(commonThemeKey, theme);
    return theme;
}

// Keep ownership at the insertion point while rendering overlays outside page containers.
export function useBodyHost() {
    const host = useHost();
    let origin: Comment | undefined;
    let observer: MutationObserver | undefined;
    onMounted(() => {
        // Let callers finish binding elements inserted in the same task.
        queueMicrotask(() => {
            if (!host?.isConnected) return;
            const doc = host.ownerDocument;
            if (!doc.body || host.parentNode === doc.body) return;
            origin = doc.createComment(`${host.localName} origin`);
            host.before(origin);
            observer = new MutationObserver(() => {
                if (!origin?.isConnected) {
                    observer?.disconnect();
                    host.remove();
                }
            });
            observer.observe(doc, { childList: true, subtree: true });
            doc.body.append(host);
        });
    });
    onUnmounted(() => {
        observer?.disconnect();
        origin?.remove();
    });
}

export function useElementClassObserver(el: HTMLElement, klass: string): Ref<boolean> {
    const hasKlass = ref(el.classList.contains(klass));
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
    const host = shallowRef(useHost());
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

const svgTargetColors = new WeakMap<HTMLElement, {
    color: Ref<string>;
    scope: EffectScope;
    users: number;
}>();

export function useSvgFilterColor(target: () => HTMLElement | undefined) {
    const color = ref('transparent');
    watch(target, (element, _, onCleanup) => {
        if (!element) {
            color.value = 'transparent';
            return;
        }

        let shared = svgTargetColors.get(element);
        if (!shared) {
            // Both SVG copies need the same color; its monitor must outlive either copy.
            const scope = effectScope(true);
            const monitor = scope.run(() => useRafMonitor(() => getComputedStyle(element).color, 20))!;
            shared = { color: monitor.trackedValue, scope, users: 0 };
            svgTargetColors.set(element, shared);
        }

        const subscription = shared;
        subscription.users += 1;
        const stop = watch(subscription.color, value => { color.value = value; }, { immediate: true, flush: 'sync' });
        onCleanup(() => {
            stop();
            if (--subscription.users === 0) {
                subscription.scope.stop();
                svgTargetColors.delete(element);
            }
        });
    }, { immediate: true, flush: 'sync' });
    return color;
}

export function useHostChildren() {
    const host = useHostElement();
    const children = shallowRef<HTMLElement[]>([]);
    const updateChildren = () => {
        const hostElement = get(host);
        set(children, hostElement ? [...hostElement.children] as HTMLElement[] : []);
    };

    watch(host, updateChildren, { immediate: true });
    useMutationObserver(host, (mutations) => {
        const hostElement = get(host);
        if (mutations.some(mutation =>
            mutation.type === 'childList'
                ? mutation.target === hostElement
                : mutation.target instanceof Element && mutation.target.parentElement === hostElement
        )) updateChildren();
    }, {
        childList: true,
        attributes: true,
        attributeFilter: ['slot'],
        subtree: true
    });

    return computed(() => get(children));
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

export function getOptionalAttrs(el: Element, attr_or_list: string | readonly string[], defaults_to?: string): string | null {
    const attrs = Array.isArray(attr_or_list) ? attr_or_list : [attr_or_list];
    return attrs.reduce((value: string | null, attr) => {
        return value ? value : el?.getAttribute(attr);
    }, null) ?? (defaults_to ?? null);
}

export function useOptionalAttrOf(elRef: Ref | ComputedRef, attr_or_list: string | readonly string[], defaults_to?: string): Ref<string | null | undefined> {
    const attrs = Array.isArray(attr_or_list) ? attr_or_list : [attr_or_list];
    const attrRef = ref(defaults_to);
    const updateValue = () => {
        const el = get(elRef);
        set(attrRef, el ? getOptionalAttrs(el, attrs, defaults_to) : defaults_to);
    };
    watch(elRef, updateValue, { immediate: true });
    useMutationObserver(elRef, updateValue, { attributeFilter: attrs });
    return attrRef;
}

export function compute(src: string | null | undefined, fallback?: number) {
    const value = src?.trim();
    if (!value) {
        return fallback;
    }

    const numberPattern = '[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)';
    const fraction = value.match(new RegExp(`^(${ numberPattern })\\s*\\/\\s*(${ numberPattern })$`));
    const result = fraction
        ? Number(fraction[1]) / Number(fraction[2])
        : new RegExp(`^${ numberPattern }$`).test(value) ? Number(value) : NaN;

    return Number.isFinite(result) ? result : fallback;
}

export function domRectsIntersectionArea(r1:DOMRect, r2:DOMRect) {
    const left = Math.max(r1.left, r2.left);
    const right = Math.min(r1.right, r2.right);
    const top = Math.max(r1.top, r2.top);
    const bottom = Math.min(r1.bottom, r2.bottom);
    return (left < right && top < bottom) ? (right - left) * (bottom - top) : 0.0;
}
