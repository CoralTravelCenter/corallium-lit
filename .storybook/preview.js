import '../src/coral/lib/index.ts';
import '../stories/guide.css';
import { getService } from 'storybook/preview-api';

document.documentElement.lang = 'ru';

export default {
    // В Storybook 11 серверные argTypes отсутствуют в контексте render.
    loaders: [async ({ component }) => {
        if (!component) return {};
        const service = getService('core/docgen', { internal: true });
        const docs = await service.queries.docgen.loaded({ id: component });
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
    initialGlobals: { theme: 'dark' },
    decorators: [(story, context) => {
        document.documentElement.dataset.pageTheme = context.globals.theme;
        return story();
    }],
    parameters: {
        controls: { disableSaveFromUI: true },
        layout: 'fullscreen',
        backgrounds: { disable: true },
        viewport: { options: {
            phone: { name: 'Телефон', styles: { width: '390px', height: '844px' } },
            desktop: { name: 'Компьютер', styles: { width: '1440px', height: '900px' } },
        } },
    },
};
