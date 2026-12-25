import '../src/coral/lib/components/CoralCollection/CoralCollection.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-collection',
    title: 'Карточки и контент/Коллекция карточек',
    component: 'coral-collection',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Коллекция карточек',
    ...controlsFor('coral-collection'),
    render: renderComponent,
};
