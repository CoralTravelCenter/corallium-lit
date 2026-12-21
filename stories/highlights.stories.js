import { component } from './component.js';

export default { id: 'highlights', title: 'Смысловые акценты' };

export const CoralIcon = { name: 'Иконка', args: { icon: 'ui--sunlight--regular' }, render: ({ icon }) => component('coral-icon', icon) };
export const CoralTag = { name: 'Метка', render: () => component('coral-tag') };
export const CoralFeature = { name: 'Характеристика', render: () => component('coral-feature') };
export const CoralBenefit = { name: 'Преимущество', render: () => component('coral-benefit') };
