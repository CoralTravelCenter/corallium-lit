import {
    computed,
    type ComputedRef,
    onMounted,
    onUnmounted,
    type Reactive,
    type Ref,
    ref,
    useHost,
    watchEffect
} from "vue";
import {
    usePreferredDark,
    useMutationObserver,
    set,
    get,
    useCssVar,
    type MaybeElementRef,
    useRafFn, watchOnce, syncRef
} from "@vueuse/core";

const systemPreferredDark = usePreferredDark();
const uiPreferredDark = useElementClassObserver(document.documentElement, 'dark');

export function useCommonTheme(componentProps: Reactive<any>) {
    return computed(() => {
        let theme;
        if (componentProps.theme === 'inherit') {
            theme = get(uiPreferredDark) ? 'dark' : 'light';
        } else {
            theme = componentProps.theme === 'system' ? (get(systemPreferredDark) ? 'dark' : 'light') : componentProps.theme;
        }
        return theme;
    });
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
    const host = ref();
    onMounted(() => set(host, useHost()));
    onUnmounted(() => set(host, null));
    return host;
}

export function iconUrlByName(name: string | undefined | null): string {
    return name ? `url(https://b2ccdn.coral.ru/content/lib/corallium/icons/${ name }.svg)` : 'none';
}

export function useOdeonIcon(target: MaybeElementRef | ComputedRef, props: Reactive<any>) {
    const initials = { initialValue: 'none' };
    const iconPrefix = useCssVar('--icon-prefix-url', target, initials)
    const iconSuffix = useCssVar('--icon-suffix-url', target, initials)
    const iconPrefixContent = useCssVar('--icon-prefix-content', target, initials);
    const iconSuffixContent = useCssVar('--icon-suffix-content', target, initials);
    const iconColorizer = useCssVar('--icon-color', target, initials);

    let targetColor = ref(null), pauseColorMonitor = ()=> {}, resumeColorMonitor = ()=> {};
    const colorMatrixFilter = computed(() => {
        const [,rgba] = (get(targetColor) ?? 'rgb(0,0,0)').match(/rgba?\((.+?)\)/) as any[];
        let [r, g, b, a = 1.0] = rgba.split(/,\s?/).map((c:string):number => Number(c));
        [r, g, b] = [r, g, b].map(c => (c / 255).toFixed(3));
        const svg = `<svg xmlns="http://www.w3.org/2000/svg">
                    <filter id="filter" color-interpolation-filters="sRGB">
                        <feColorMatrix type="matrix" values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${a} 0"></feColorMatrix>
                    </filter></svg>`;
        return `url(data:image/svg+xml;base64,${ btoa(svg) }#filter)`;
    });

    watchOnce(() => get(target) && (props.iconPrefix || props.iconSuffix), () => {
        let trackedValue;
        ({
            trackedValue,
            pause: pauseColorMonitor,
            resume: resumeColorMonitor
        } = useRafMonitor(makeGetter(getComputedStyle(get(target) as Element), 'color')));
        syncRef(trackedValue, targetColor);
    });

    watchEffect(() => {
        set(iconPrefix, iconUrlByName(props.iconPrefix));
        set(iconPrefixContent, props.iconPrefix ? "''" : 'none')
    });
    watchEffect(() => {
        set(iconSuffix, iconUrlByName(props.iconSuffix));
        set(iconSuffixContent, props.iconSuffix ? "''" : 'none')
    });
    watchEffect(() => {
        set(iconColorizer, (props.iconPrefix || props.iconSuffix) ? get(colorMatrixFilter) : 'none');
        if (props.iconPrefix || props.iconSuffix) {
            resumeColorMonitor();
        } else {
            pauseColorMonitor();
        }
    });
}


export function makeGetter(obj: any, prop: string) {
    return ():any => !!obj && !!prop ? obj[prop] : null;
}

export function useRafMonitor(getter: CallableFunction) {
    const trackedValue = ref(getter());
    const { pause, resume } = useRafFn(() => {
        set(trackedValue, getter());
    });
    return { trackedValue, pause, resume }
}