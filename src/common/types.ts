export const validColorThemes = ['light', 'dark'];
export type ColorTheme = typeof validColorThemes[number];

export const validToneAttributes = ['tone', 'mood'];
export type ToneAttribute = typeof validToneAttributes[number];

export const validTones = ['light', 'dark'];
export type Tone = typeof validTones[number];

export const validThemes = ['inherit', 'system', 'dark', 'light'];
export type Themes = typeof validThemes[number];

export const validButtonTraits = ['vivid', 'pale', 'ghost', 'inline'];
export type ButtonTrait = typeof validButtonTraits[number];

export const validButtonShapes = ['pill', 'rounded'];
export type ButtonShape = typeof validButtonShapes[number];

export const validButtonSizes = ['large', 'medium', 'small'];
export type ButtonSize = typeof validButtonSizes[number];

// @ts-ignore
export { layoutBreakpoints } from './layout-breakpoints.cjs';

// export const layoutBreakpoints: Record<string, number> = {
//     s: 0,
//     m: 768,
//     l: 1024,
//     xl: 1280,
//     xxl: 1440
// };
