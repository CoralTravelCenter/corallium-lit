import '../src/coral/lib/components/CoralContactList/CoralContactList.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-contact-list',
    title: 'Контакты/Список контактов',
    component: 'coral-contact-list',
};

export const Example = {
    name: 'Список контактов',
    ...controlsFor('coral-contact-list'),
    render: renderComponent,
};
