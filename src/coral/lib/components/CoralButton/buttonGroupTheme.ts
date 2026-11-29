import { shallowReactive, type ComputedRef } from 'vue';

export const buttonGroupThemes = shallowReactive(new WeakMap<Element, ComputedRef<string>>());
export const groupThemeSources = new WeakSet<ComputedRef<string>>();
