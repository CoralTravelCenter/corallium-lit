export default {
    framework: {
        name: '@storybook/web-components-vite',
        options: { builder: { viteConfigPath: '.storybook/vite.config.js' } },
    },
    stories: ['../stories/*.stories.js'],
    storySorts: [{ order: ['Начало работы', 'Основы', 'Кнопки и действия', 'Навигация и раскрытие', 'Контент и изображения', 'Смысловые акценты', 'Коллекции и прокрутка', 'Контакты', 'Предложения и диалоги'] }],
    core: { disableTelemetry: true },
};
