import { component } from './component.js';

export default { id: 'actions', title: 'Кнопки и действия' };

export const CoralButton = { name: 'Кнопка', render: () => component('coral-button') };
export const CoralButtonGroup = { name: 'Группа кнопок', render: () => component('coral-button-group') };
export const CoralNavButton = { name: 'Кнопка навигации', render: () => component('coral-nav-button') };
