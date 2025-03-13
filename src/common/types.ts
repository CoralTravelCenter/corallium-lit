export type ColorTheme = 'dark' | 'light';

export const validThemes = ['inherit', 'system', 'dark', 'light'];
export type Themes = typeof validThemes[number];

export const validButtonTraits = ['vivid', 'pale', 'ghost', 'inline'];
export type ButtonTrait = typeof validButtonTraits[number];

export const validButtonShapes = ['pill', 'rounded'];
export type ButtonShape = typeof validButtonShapes[number];

export const validButtonSizes = ['large', 'medium', 'small'];
export type ButtonSize = typeof validButtonSizes[number];
