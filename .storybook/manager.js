import '@fontsource-variable/manrope/wght.css';
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

const ink = '#24262B';
const muted = '#626773';
const accent = '#006A9B';
const line = '#E5E7EB';
const paper = '#FFFFFF';

addons.setConfig({
    theme: create({
        base: 'light', brandTitle: 'Coral Travel', brandUrl: './', brandTarget: '_self',
        brandImage: 'https://b2ccdn.coral.ru/content/logos/main_current_31012024134246.svg',
        fontBase: '"Manrope Variable", sans-serif',
        colorPrimary: accent,
        colorSecondary: accent,
        appBg: '#F8F9FA',
        appHoverBg: '#ECEEF1',
        appContentBg: paper,
        appPreviewBg: paper,
        appBorderColor: line,
        appBorderRadius: 8,
        textColor: ink,
        textMutedColor: muted,
        textInverseColor: paper,
        barBg: paper,
        barTextColor: muted,
        barHoverColor: ink,
        barSelectedColor: accent,
        inputBg: paper,
        inputBorder: line,
        inputTextColor: ink,
        inputBorderRadius: 6,
    }),
    layout: { showPanel: false },
    toolbar: {
        isolationMode: { hidden: true },
        zoom: { hidden: true },
        fullscreen: { hidden: true },
        'open-in-editor': { hidden: true },
    },
    sidebar: { showRoots: true },
});
