import '../src/coral/lib/components/CoralPictorial/CoralPictorial.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-pictorial',
    title: 'Карточки и контент/Карточка с изображением',
    component: 'coral-pictorial',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Карточка с изображением',
    ...controlsFor('coral-pictorial'),
    render: renderComponent,
};
