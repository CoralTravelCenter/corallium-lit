import '../src/coral/lib/components/CoralIntro/CoralIntro.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-intro',
    title: 'Карточки и контент/Вступление',
    component: 'coral-intro',
};

export const Example = {
    name: 'Вступление',
    ...controlsFor('coral-intro'),
    render: renderComponent,
};
