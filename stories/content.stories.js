import { component } from './component.js';

export default { id: 'content', title: 'Контент и изображения' };

export const CoralImage = { name: 'Изображение', render: () => component('coral-image') };
export const CoralMainBanner = { name: 'Главный баннер', render: () => component('coral-main-banner') };
export const CoralIntro = { name: 'Вступление раздела', render: () => component('coral-intro') };
export const CoralPictorial = { name: 'Карточка с изображением', render: () => component('coral-pictorial') };
