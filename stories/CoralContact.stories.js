import '../src/coral/lib/components/CoralContact/CoralContact.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-contact',
    title: 'Контакты/Контакт',
    component: 'coral-contact',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Контакт',
    ...controlsFor('coral-contact'),
    render: renderComponent,
};
