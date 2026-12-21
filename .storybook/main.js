// Сохраняем старые ссылки на группы, включая параметры примеров и адреса iframe.
const legacyLinks = head => head + `<script>
    {
        const url = new URL(location.href);
        const key = url.searchParams.has('path') ? 'path' : 'id';
        const value = url.searchParams.get(key);
        const match = value?.match(/^((?:[/]story[/])?)(actions|collections|contacts|content|highlights|navigation|offers)--(coral-[a-z-]+)$/);
        if (match) {
            url.searchParams.set(key, match[1] + match[3] + '--example');
            history.replaceState(history.state, '', url);
        }
    }
</script>`;

export default {
    managerHead: legacyLinks,
    previewHead: legacyLinks,
    framework: {
        name: '@storybook/web-components-vite',
        options: { builder: { viteConfigPath: '.storybook/vite.config.js' } },
    },
    stories: ['../stories/*.stories.js'],
    storySorts: [{ order: [
        'Начало работы',
        'Основы',
        'Кнопки', ['Кнопка', 'Группа кнопок', 'Кнопка навигации'],
        'Навигация', ['Вкладки', 'Панель вкладки', 'Навигация по странице'],
        'Аккордеон и подсказки', ['Аккордеон', 'Подсказка'],
        'Изображения и баннеры', ['Изображение', 'Главный баннер'],
        'Карточки и контент', ['Карточка с изображением', 'Вступление', 'Коллекция карточек'],
        'Иконки и метки', ['Иконка', 'Метка', 'Характеристика', 'Преимущество'],
        'Слайдер', ['Слайдер', 'Слайд', 'Индикатор страниц'],
        'Контакты', ['Контакт', 'Список контактов', 'Контакты Coral'],
        'Всплывающие элементы', ['Всплывающее окно', 'Боковая панель', 'Плавающая кнопка'],
        'Таймер', ['Обратный отсчёт'],
    ] }],
    core: { disableTelemetry: true },
};
