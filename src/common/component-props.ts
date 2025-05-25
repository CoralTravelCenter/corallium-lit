import type { ButtonShape, Theme } from "./types.ts";

export interface Themed {
    theme?: Theme
}
export const themedDefaults = {
    theme: 'inherit'
}

export interface Shaped {
    shape?: ButtonShape
}
export const shapedDefaults = {
    shape: 'pill'
};

export interface Disabled {
    disabled?: boolean
}
export const disabledDefaults = {
    disabled: false
}