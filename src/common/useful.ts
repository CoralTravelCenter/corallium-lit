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
    useHost,
    watch
} from "vue";
import {
    get,
    type MaybeElementRef,
    set,
    useElementSize,
    useIntersectionObserver,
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

type InheritedTheme = ComputedRef<string> | string | null;
const hostThemes = new WeakMap<Element, { theme: ComputedRef<string>; inherited: Ref<InheritedTheme> }>();

// Synchronous moves preserve the Vue instance, so inject() won't run again.
export function refreshInheritedTheme(host: HTMLElement) {
    const binding = hostThemes.get(host);
    if (!binding) return;
    let node: Node | null = host;
    while (node) {
        node = node instanceof ShadowRoot ? node.host
            : (node instanceof Element && node.assignedSlot) || node.parentNode;
        const parent = node instanceof Element && hostThemes.get(node);
        if (parent) {
            binding.inherited.value = parent.theme;
            return;
        }
    }
    binding.inherited.value = null;
}

export function useCommonTheme(
    componentProps: Reactive<any>,
    inheritance: boolean | ((inheritedTheme: InheritedTheme) => string | null | undefined) = false
) {
    const inheritedTheme = shallowRef<InheritedTheme>(null);
    inheritedTheme.value = inject<InheritedTheme>(commonThemeKey, null);
    const theme = computed(() => {
        const requestedTheme = componentProps.theme ?? 'inherit';
        if (requestedTheme === 'inherit') {
            const inherited = typeof inheritance === 'function'
                ? inheritance(inheritedTheme.value)
                : inheritance ? null : get(inheritedTheme.value);
            return inherited ?? get(siteTheme);
        }
        return requestedTheme === 'system' ? (get(systemPreferredDark) ? 'dark' : 'light') : requestedTheme;
    });
    provide(commonThemeKey, theme);
    const host = useHost();
    if (host) {
        hostThemes.set(host, { theme, inherited: inheritedTheme });
        onUnmounted(() => hostThemes.delete(host));
    }
    return theme;
}

const hostMoveHandlers = new WeakMap<HTMLElement, () => void>();

export function notifyHostMove(host: HTMLElement) {
    hostMoveHandlers.get(host)?.();
}

// Vue keeps the instance mounted during synchronous moves, but the browser drops top-layer state.
export function useHostPlacement(restore: () => void) {
    const host = useHost();
    if (!host) return;
    onMounted(() => {
        hostMoveHandlers.set(host, restore);
        restore();
    });
    onUnmounted(() => hostMoveHandlers.delete(host));
}

export function useHostElement() {
    const host = shallowRef(useHost());
    onUnmounted(() => set(host, null));
    return host;
}

export function iconUrlByName(name: string | undefined | null): string {
    return name ? `url(https://b2ccdn.coral.ru/content/lib/corallium/icons/${ name }.svg)` : 'none';
}

export function useRafMonitor(getter: CallableFunction, fps?: number) {
    const trackedValue = ref(getter());
    const { pause, resume } = useRafFn(() => {
        set(trackedValue, getter());
    }, { immediate: true, fpsLimit: fps });
    return { trackedValue, pause, resume }
}

const iconAttributes = ['icon', 'icon-prefix', 'icon-suffix'];

export function useSvgFilter(host: HTMLElement, target: () => HTMLElement) {
    function syncIcons() {
        const element = target();
        for (const attr of iconAttributes) {
            const name = host.getAttribute(attr);
            element.style.setProperty(`--${attr}-url`, iconUrlByName(name));
            element.style.setProperty(`--${attr}-content`, name ? "''" : 'none');
        }
    }
    useMutationObserver(host, syncIcons, { attributeFilter: iconAttributes });

    // Fragment URLs resolve in the painted element's tree, including nested shadow roots.
    const container = shallowRef<ShadowRoot | HTMLElement>();
    const color = ref<string>();
    function updateContainer(element: HTMLElement) {
        const root = element.getRootNode();
        container.value = root instanceof ShadowRoot ? root : element.ownerDocument.body;
    }
    function updateColor() {
        const element = target();
        updateContainer(element);
        color.value = getComputedStyle(element).color;
    }
    const monitor = useRafFn(updateColor, { immediate: false, fpsLimit: 20 });
    watch(target, (element, _, onCleanup) => {
        syncIcons();
        updateContainer(element);
        // Read after the current batch of DOM writes, before the first paint.
        let active = true;
        queueMicrotask(() => {
            if (active) updateColor();
        });
        onCleanup(() => {
            active = false;
            for (const attr of iconAttributes) {
                element.style.removeProperty(`--${attr}-url`);
                element.style.removeProperty(`--${attr}-content`);
            }
        });
    }, { immediate: true });
    const visibility = useIntersectionObserver(target, entries => {
        // A queued notification can arrive after the filter was removed.
        if (!visibility.isActive.value) return;
        if (entries[entries.length - 1]?.isIntersecting) {
            updateColor();
            monitor.resume();
        } else {
            monitor.pause();
        }
    });
    return { container, color };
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
        const slots: Record<string, HTMLElement[]> = Object.create(null);
        for (const element of get(hostChildren)) {
            // "default" is our alias for the unnamed slot, not a literal slot name.
            if (element.slot === 'default') continue;
            const name = element.slot || 'default';
            (slots[name] ??= []).push(element);
        }
        return slots;
    });
}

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
