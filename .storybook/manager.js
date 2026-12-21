import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
    theme: create({
        base: 'light', brandTitle: 'Corallium', brandUrl: './', brandTarget: '_self',
        colorPrimary: '#0077b1', colorSecondary: '#0077b1', appBg: '#f3f8fc',
    }),
    layout: { showPanel: false },
    sidebar: { showRoots: true },
});
