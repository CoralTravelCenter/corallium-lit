import '@fontsource-variable/manrope/wght.css';
import { createElement } from 'react';
import { builderId } from './accordion.js';
import { Builder } from './Builder.jsx';
import { addons, types } from 'storybook/manager-api';
import { STORY_PREPARED } from 'storybook/internal/core-events';
import { create } from 'storybook/theming';

const ink = '#24262B';
const muted = '#626773';
const accent = '#006A9B';
const line = '#E5E7EB';
const paper = '#FFFFFF';
const panelWidth = 360;
const isComponent = id => id?.startsWith('coral-');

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
    layout: {
        panelPosition: 'right',
        rightPanelWidth: panelWidth,
        recentVisibleSizes: { rightPanelWidth: panelWidth },
    },
    layoutCustomisations: {
        showPanel: ({ viewMode, storyId }) => viewMode === 'story' && isComponent(storyId),
    },
    toolbar: {
        isolationMode: { hidden: true },
        zoom: { hidden: true },
        fullscreen: { hidden: true },
        'open-in-editor': { hidden: true },
    },
    sidebar: {
        showRoots: true,
        renderLabel: item => item.type === 'docs' ? 'Документация' : item.name,
    },
});

addons.register('coral/controls', api => {
    api.on(STORY_PREPARED, ({ id }) => {
        if (!isComponent(id)) return;
        api.togglePanelPosition('right');
        api.setSelectedPanel(id === builderId ? 'coral/builder' : 'addon-controls');
    });
});

addons.register('coral/builder', () => {
    addons.add('coral/builder', {
        type: types.PANEL,
        title: 'Конструктор',
        disabled: parameters => !parameters?.coralBuilder,
        render: props => createElement(Builder, props),
    });
});
