export const validColorThemes = ['light', 'dark'] as const;
export type ColorTheme = typeof validColorThemes[number];

export const validToneAttributes = ['tone', 'mood'] as const;
export type ToneAttribute = typeof validToneAttributes[number];

export const validTones = ['light', 'dark'] as const;
export type Tone = typeof validTones[number];

export const validThemes = ['inherit', 'system', 'dark', 'light'] as const;
export type Theme = typeof validThemes[number];

export const validButtonTraits = ['vivid', 'pale', 'ghost', 'inline'] as const;
export type ButtonTrait = typeof validButtonTraits[number];

export const validPictorialTraits = ['plain', 'vivid'] as const;
export type PictorialTrait = typeof validPictorialTraits[number];

export const validPictorialLayouts = ['normal', 'alt'] as const;
export type PictorialLayout = typeof validPictorialLayouts[number];

export const validButtonShapes = ['pill', 'rounded'] as const;
export type ButtonShape = typeof validButtonShapes[number];

export const validButtonSizes = ['large', 'medium', 'small'] as const;
export type ButtonSize = typeof validButtonSizes[number];

export const validLayoutKeys = ['phone', 'tablet', 'note', 'desktop', 'wide'] as const;
export type LayoutKey = typeof validLayoutKeys[number];

export const validPagerScaleTypes = ['discrete', 'continuous', 'off'] as const;
export type PagerScale = typeof validPagerScaleTypes[number];
export type ContinuousPagerState = {
    visibleFraction: number;
    shiftFraction: number;
};

export const validCollectionOverflows = ['wrap', 'scroll'] as const;
export type CollectionOverflow = typeof validCollectionOverflows[number];

export const validCollectionItemsLayouts = ['normal', 'alt', 'alternate'] as const;
export type CollectionItemsLayout = typeof validCollectionItemsLayouts[number];

// export * from './icons.ts';

export const layoutBreakpoints: Record<LayoutKey, number> = {
    phone: 0,
    tablet: 768,
    note: 1024,
    desktop: 1280,
    wide: 1370
};

type ComponentsMeta = {
    CoralMainBanner: {
        visualAspectRatio: Record<LayoutKey, number>;
    }
};

export const componentsMeta: ComponentsMeta = {
    CoralMainBanner: {
        visualAspectRatio: { phone: 396/520, tablet: 608/320, note: 864/380, desktop: 1120/420, wide: 1370/520 }
    }
}

// export const layoutBreakpoints: Record<string, number> = {
//     s: 0,
//     m: 768,
//     l: 1024,
//     xl: 1280,
//     xxl: 1440
// };
