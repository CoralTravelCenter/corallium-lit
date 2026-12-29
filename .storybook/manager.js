import '@fontsource-variable/manrope/wght.css';
import './ui.css';
import './manager.css';
import { createElement } from 'react';
import { Builder, builders } from './Builder.jsx';
import { addons, types } from 'storybook/manager-api';
import { GLOBALS_UPDATED, SET_GLOBALS, STORY_PREPARED } from 'storybook/internal/core-events';
import { create } from 'storybook/theming';

const panelWidth = 360;
const isComponent = id => id?.startsWith('coral-');

function managerTheme(base) {
    document.documentElement.dataset.pageTheme = base;
    const styles = getComputedStyle(document.documentElement);
    const token = name => styles.getPropertyValue('--' + name).trim();
    return create({
        base, brandTitle: 'Coral Travel', brandUrl: './', brandTarget: '_self',
        brandImage: 'https://b2ccdn.coral.ru/content/logos/main_current_31012024134246.svg',
        fontBase: token('family'),
        colorPrimary: token('accent'),
        colorSecondary: token('accent'),
        appBg: token('surface'),
        appHoverBg: token('hover'),
        appContentBg: token('paper'),
        appPreviewBg: token('paper'),
        appBorderColor: token('line'),
        appBorderRadius: parseInt(token('card'), 10),
        textColor: token('ink'),
        textMutedColor: token('muted'),
        textInverseColor: token('paper'),
        barBg: token('paper'),
        barTextColor: token('muted'),
        barHoverColor: token('ink'),
        barSelectedColor: token('accent'),
        inputBg: token('paper'),
        inputBorder: token('field-line'),
        inputTextColor: token('ink'),
        inputBorderRadius: parseInt(token('radius'), 10),
    });
}

addons.setConfig({
    theme: managerTheme('light'),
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
    function syncTheme({ globals }) {
        const base = globals?.theme === 'dark' ? 'dark' : 'light';
        api.setOptions({ theme: managerTheme(base) });
    }
    api.on(SET_GLOBALS, syncTheme);
    api.on(GLOBALS_UPDATED, syncTheme);
    api.on(STORY_PREPARED, ({ id }) => {
        if (!isComponent(id)) return;
        api.togglePanelPosition('right');
        api.setSelectedPanel(builders[id] ? 'coral/builder' : 'addon-controls');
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
