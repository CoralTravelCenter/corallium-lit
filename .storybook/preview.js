import './ui.css';
import { componentTheme } from './themes.js';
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
        const children = {
            'coral-tabs': ['coral-tab'],
            'coral-slider': ['coral-slide', 'coral-nav-button', 'coral-pager'],
            'coral-contact-generic': ['coral-contact', 'coral-contact-list'],
        }[component];
        if (children && viewMode === 'docs') {
            const nested = await Promise.all(children.map(async id => ({
                id, docs: await service.queries.docgen.loaded({ id }),
            })));
            return { docs, nested };
        }
        return { docs };
    }],
    globalTypes: {
        theme: { description: 'Тема компонентов' },
        typography: {
            description: 'Русская типографика текста примеров',
            toolbar: {
                title: 'Типографика', icon: 'paragraph',
                items: [{ value: true, title: 'Типографика включена' }, { value: false, title: 'Типографика выключена' }],
            },
        },
    },
    initialGlobals: { theme: componentTheme(), typography: true },
    decorators: [(story, context) => {
        // Иконки каталога относятся к интерфейсу, а не к демонстрации компонента.
        const catalog = ['basics--icons', 'basics--icon-filters'].includes(context.id);
        document.documentElement.dataset.pageTheme = catalog ? 'dark' : context.globals.theme;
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
