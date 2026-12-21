import '../src/coral/lib/components/CoralPictorial/CoralPictorial.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-pictorial',
    title: 'Карточки и контент/Карточка с изображением',
    component: 'coral-pictorial',
};

export const Example = {
    name: 'Карточка с изображением',
    ...controlsFor('coral-pictorial'),
    render: renderComponent,
};
