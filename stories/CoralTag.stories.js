import '../src/coral/lib/components/CoralTag/CoralTag.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-tag',
    title: 'Иконки и метки/Метка',
    component: 'coral-tag',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Метка',
    ...controlsFor('coral-tag'),
    render: renderComponent,
};

export const WithoutIcon = {
    ...Example,
    name: 'Без иконки',
    args: { ...Example.args, icon: '' },
};
