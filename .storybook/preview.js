import '../src/coral/lib/index.ts';
import '../stories/guide.css';
import { getService } from 'storybook/preview-api';

document.documentElement.lang = 'ru';

export default {
    // В Storybook 11 серверные argTypes отсутствуют в контексте render.
    loaders: [async ({ component, viewMode }) => {
        if (!component) return {};
        const service = getService('core/docgen', { internal: true });
        const docs = await service.queries.docgen.loaded({ id: component });
        const child = { 'coral-tabs': 'coral-tab', 'coral-slider': 'coral-slide' }[component];
        if (child && viewMode === 'docs') {
            const nested = await service.queries.docgen.loaded({ id: child });
            return { docs, child, nested };
        }
        return { docs };
    }],
    globalTypes: {
        theme: {
            description: 'Тема компонентов',
            toolbar: {
                icon: 'paintbrush', dynamicTitle: true,
                items: [{ value: 'light', title: 'Светлая' }, { value: 'dark', title: 'Тёмная' }],
            },
        },
    },
    initialGlobals: { theme: 'light' },
    decorators: [(story, context) => {
        document.documentElement.dataset.pageTheme = context.globals.theme;
        return story();
    }],
    parameters: {
        actions: { disable: true },
        interactions: { disable: true },
        controls: { disableSaveFromUI: true },
        docs: { codePanel: false },
        layout: 'fullscreen',
        backgrounds: { disable: true },
        measure: { disable: true },
        outline: { disable: true },
        viewport: { options: {
            phone: { name: 'Телефон', styles: { width: '390px', height: '844px' } },
            tablet: { name: 'Планшет', styles: { width: '768px', height: '1024px' } },
            desktop: { name: 'Компьютер', styles: { width: '1440px', height: '900px' } },
        } },
    },
};
