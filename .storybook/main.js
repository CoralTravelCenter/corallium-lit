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
    docs: { defaultName: 'Документация' },
    framework: {
        name: '@storybook/web-components-vite',
        options: { builder: { viteConfigPath: '.storybook/vite.config.js' } },
    },
    stories: ['../stories/*.stories.js'],
    storySorts: [{ order: [
        'Начало работы',
        'Основы',
        'Кнопки', ['Кнопка', 'Группа кнопок', 'Кнопка навигации'],
        'Навигация', ['Вкладки', 'Навигация по странице'],
        'Аккордеон и подсказки', ['Аккордеон', 'Подсказка'],
        'Изображения и баннеры', ['Изображение', 'Главный баннер'],
        'Карточки и контент', ['Карточка с изображением', 'Вступление', 'Коллекция карточек'],
        'Иконки и метки', ['Иконка', 'Метка', 'Характеристика', 'Преимущество'],
        'Слайдер', ['Слайдер', 'Индикатор страниц'],
        'Контакты', ['Контакт', 'Список контактов', 'Контакты Coral'],
        'Всплывающие элементы', ['Всплывающее окно', 'Боковая панель', 'Плавающая кнопка'],
        'Таймер', ['Обратный отсчёт'],
    ] }],
    features: { sidebarOnboardingChecklist: false },
    core: { disableTelemetry: true },
};
