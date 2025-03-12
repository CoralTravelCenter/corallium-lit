export type ColorTheme = 'dark' | 'light';

export const validThemes = ['inherit', 'system', 'dark', 'light'];
export type Themes = typeof validThemes[number];