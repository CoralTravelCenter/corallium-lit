import { shallowRef, type ComputedRef, type ShallowRef } from 'vue';

// A reactive WeakMap would retain DOM keys in Vue's dependency map.
const themes = new WeakMap<Element, ShallowRef<ComputedRef<string> | undefined>>();
export const groupThemeSources = new WeakSet<ComputedRef<string>>();

export function groupThemeFor(button: Element) {
    let source = themes.get(button);
    if (!source) {
        source = shallowRef<ComputedRef<string>>();
        themes.set(button, source);
    }
    return source;
}
