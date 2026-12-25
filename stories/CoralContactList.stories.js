import '../src/coral/lib/components/CoralContactList/CoralContactList.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-contact-list',
    title: 'Контакты/Список контактов',
    component: 'coral-contact-list',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Список контактов',
    ...controlsFor('coral-contact-list'),
    render: renderComponent,
};
