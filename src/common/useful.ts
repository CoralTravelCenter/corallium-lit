import { computed, type Reactive, type Ref, ref } from "vue";
import { usePreferredDark, useMutationObserver, set, get } from "@vueuse/core";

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