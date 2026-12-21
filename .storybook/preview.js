import '../src/coral/lib/index.ts';
import '../stories/guide.css';

document.documentElement.lang = 'ru';

export default {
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
        layout: 'fullscreen',
        backgrounds: { disable: true },
        viewport: { options: {
            phone: { name: 'Телефон', styles: { width: '390px', height: '844px' } },
            desktop: { name: 'Компьютер', styles: { width: '1440px', height: '900px' } },
        } },
    },
};
