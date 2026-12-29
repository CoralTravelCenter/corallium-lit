import '@fontsource-variable/manrope/wght.css';
import './ui.css';
import './manager.css';
import { saveComponentTheme } from './themes.js';
import { MoonIcon, SunIcon } from '@storybook/icons';
import { createElement } from 'react';
import { Builder, builders } from './Builder.jsx';
import { addons, types, useGlobals } from 'storybook/manager-api';
import { STORY_PREPARED } from 'storybook/internal/core-events';
import { create } from 'storybook/theming';

const panelWidth = 360;
const isComponent = id => id?.startsWith('coral-');

function managerTheme() {
    const styles = getComputedStyle(document.documentElement);
    const token = name => styles.getPropertyValue('--' + name).trim();
    return create({
        base: 'dark', brandTitle: 'Coral Travel', brandUrl: './', brandTarget: '_self',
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
    theme: managerTheme(),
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

function ComponentTheme() {
    const [globals, updateGlobals] = useGlobals();
    const dark = globals.theme === 'dark';
    const title = dark ? 'Включить светлую тему компонентов' : 'Включить тёмную тему компонентов';
    return createElement('button', {
        type: 'button', className: 'component-theme', title, 'aria-label': title,
        onClick() {
            const theme = dark ? 'light' : 'dark';
            updateGlobals({ theme });
            saveComponentTheme(theme);
        },
    }, createElement(dark ? SunIcon : MoonIcon, { 'aria-hidden': true }));
}

addons.register('coral/controls', api => {
    addons.add('coral/component-theme', {
        type: types.TOOL,
        title: 'Тема компонентов',
        match: ({ viewMode, storyId }) => viewMode === 'story' && (isComponent(storyId)
            || ['basics--colors', 'basics--layout', 'basics--typography'].includes(storyId)),
        render: ComponentTheme,
    });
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
