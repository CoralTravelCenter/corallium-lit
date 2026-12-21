import { component } from './component.js';

export default { id: 'navigation', title: 'Навигация и раскрытие' };

export const CoralTabs = { name: 'Вкладки', render: () => component('coral-tabs') };
export const CoralTab = { name: 'Панель вкладки', render: () => component('coral-tab') };
export const CoralPageNav = { name: 'Навигация по странице', render: () => component('coral-page-nav') };
export const CoralAccordion = { name: 'Аккордеон', render: () => component('coral-accordion') };
export const CoralTooltip = { name: 'Подсказка', render: () => component('coral-tooltip') };
