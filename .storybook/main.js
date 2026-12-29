// Сохраняем старые ссылки на группы, включая параметры примеров и адреса iframe.
const legacyLinks = head => head + `<script>
    {
        const url = new URL(location.href);
        const key = url.searchParams.has('path') ? 'path' : 'id';
        const value = url.searchParams.get(key);
        const match = value?.match(/^((?:[/]story[/])?)(actions|collections|contacts|content|highlights|navigation|offers)--(coral-[a-z-]+)$/);
        const path = match ? match[1] + match[3] + '--example' : value;
        const target = path
            ?.replace(/(^|[/])coral-tab--/, '$1coral-tabs--')
            .replace(/--документация$/, '--docs')
            .replace('coral-nav-button--docs', 'coral-slider--docs')
            .replace(/(^|[/])coral-slide--/, '$1coral-slider--');
        if (target && target !== value) {
            url.searchParams.set(key, target);
            history.replaceState(history.state, '', url);
        }
    }
</script>`;

export default {
    managerHead: legacyLinks,
    previewHead: legacyLinks,
    addons: ['@storybook/addon-docs'],
    docs: { defaultName: 'Docs' },
    framework: {
        name: '@storybook/web-components-vite',
        options: { builder: { viteConfigPath: '.storybook/vite.config.js' } },
    },
    stories: ['../stories/*.stories.js'],
    storySorts: [{ order: [
        'Начало работы',
        'Основы',
        'Кнопки', ['Кнопка', 'Группа кнопок'],
        'Навигация', ['Вкладки', 'Навигация по странице'],
        'Аккордеон и подсказки', ['Аккордеон', 'Подсказка'],
        'Изображения и баннеры', ['Изображение', 'Главный баннер'],
        'Карточки и контент', ['Карточка с изображением', 'Текст и заголовок', 'Коллекция карточек'],
        'Иконки и метки', ['Иконка', 'Метка', 'Характеристика', 'Преимущество'],
        'Слайдер', ['Слайдер'],
        'Контакты', ['Контакты Coral'],
        'Всплывающие элементы', ['Всплывающее окно', 'Боковая панель', 'Плавающая кнопка'],
        'Таймер', ['Обратный отсчёт'],
    ] }],
    features: { sidebarOnboardingChecklist: false },
    core: { disableTelemetry: true },
};
