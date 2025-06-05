import type { ButtonShape, Theme } from "./types.ts";

export interface Themed {
    theme?: Theme
}
export const themedDefaults: Themed = {
    theme: 'inherit'
}

export interface Shaped {
    shape?: ButtonShape
}
export const shapedDefaults: Shaped = {
    shape: 'pill'
};

export interface Disabled {
    disabled?: boolean
}
export const disabledDefaults: Disabled = {
    disabled: false
}