import { computed, type ComputedRef, type Reactive, type Ref, ref, watchEffect } from "vue";
import {
    usePreferredDark,
    useMutationObserver,
    set,
    get,
    useCssVar,
    type MaybeElementRef,
    useRafFn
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

function iconUrlByName(name: string): string {
    return name ? `url(https://b2ccdn.coral.ru/content/lib/corallium/icons/${ name }.svg)` : 'none';
}

export function useOdeonIcon(target: MaybeElementRef | ComputedRef, props: Reactive<any>) {
    const initials = { initialValue: 'none' };
    const iconPrefix = useCssVar('--icon-prefix-url', target, initials)
    const iconSuffix = useCssVar('--icon-suffix-url', target, initials)
    const iconPrefixContent = useCssVar('--icon-prefix-content', target, initials);
    const iconSuffixContent = useCssVar('--icon-suffix-content', target, initials);
    const iconColorizer = useCssVar('--icon-color', target, initials);
    watchEffect(() => {
        set(iconPrefix, iconUrlByName(props.iconPrefix));
        set(iconPrefixContent, props.iconPrefix ? "''" : 'none')
    });
    watchEffect(() => {
        set(iconSuffix, iconUrlByName(props.iconSuffix));
        set(iconSuffixContent, props.iconSuffix ? "''" : 'none')
    });
    watchEffect(() => {
        set(iconColorizer, props.iconPrefix || props.iconSuffix ? 'blur(8px)' : 'none');
    });
}


export function makeGetter(obj: any, prop: string) {
    return ():any => !!obj && !!prop ? obj[prop] : null;
}

export function useRafMonitor(getter: CallableFunction) {
    const trackedValue = ref(getter());
    const { pause } = useRafFn(() => {
        set(trackedValue, getter());
    });
    return { trackedValue, pause, stop: pause }
}