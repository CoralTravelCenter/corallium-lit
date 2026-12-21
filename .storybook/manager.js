import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
    theme: create({
        base: 'dark', brandTitle: 'Corallium', brandUrl: './', brandTarget: '_self',
        colorPrimary: '#65d3ff', colorSecondary: '#65d3ff', appBg: '#121e2b',
    }),
    layout: { showPanel: false },
    sidebar: { showRoots: true },
});
