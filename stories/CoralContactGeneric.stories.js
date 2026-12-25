import '../src/coral/lib/components/CoralContact/CoralContactGeneric.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-contact-generic',
    title: 'Контакты/Контакты Coral',
    component: 'coral-contact-generic',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Контакты Coral',
    ...controlsFor('coral-contact-generic'),
    render: renderComponent,
};
