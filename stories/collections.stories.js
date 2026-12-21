import { component } from './component.js';

export default { id: 'collections', title: 'Коллекции и прокрутка' };

export const CoralSlider = { name: 'Слайдер', render: () => component('coral-slider') };
export const CoralSlide = { name: 'Слайд', render: () => component('coral-slide') };
export const CoralPager = { name: 'Индикатор страниц', render: () => component('coral-pager') };
export const CoralCollection = { name: 'Коллекция карточек', render: () => component('coral-collection') };
