import { component } from './component.js';

export default { id: 'offers', title: 'Предложения и диалоги' };

export const CoralPopup = { name: 'Всплывающее предложение', render: () => component('coral-popup') };
export const CoralAside = { name: 'Боковое предложение', render: () => component('coral-aside') };
export const CoralBubble = { name: 'Компактное предложение', render: () => component('coral-bubble') };
export const CoralTimer = { name: 'Обратный отсчёт', render: () => component('coral-timer') };
