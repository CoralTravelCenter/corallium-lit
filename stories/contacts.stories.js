import { component } from './component.js';

export default { id: 'contacts', title: 'Контакты' };

export const CoralContact = { name: 'Контакт', render: () => component('coral-contact') };
export const CoralContactList = { name: 'Список контактов', render: () => component('coral-contact-list') };
export const CoralContactGeneric = { name: 'Готовые контакты Coral', render: () => component('coral-contact-generic') };
