import './ui.css';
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
        const children = { 'coral-tabs': ['coral-tab'], 'coral-slider': ['coral-slide', 'coral-nav-button'] }[component];
        if (children && viewMode === 'docs') {
            const nested = await Promise.all(children.map(async id => ({
                id, docs: await service.queries.docgen.loaded({ id }),
            })));
            return { docs, nested };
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
        typography: {
            description: 'Русская типографика текста примеров',
            toolbar: {
                title: 'Типографика', icon: 'paragraph',
                items: [{ value: true, title: 'Типографика включена' }, { value: false, title: 'Типографика выключена' }],
            },
        },
    },
    initialGlobals: { theme: 'light', typography: true },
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
