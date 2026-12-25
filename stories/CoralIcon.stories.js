import '../src/coral/lib/components/CoralIcon/CoralIcon.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-icon',
    title: 'Иконки и метки/Иконка',
    component: 'coral-icon',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Иконка',
    ...controlsFor('coral-icon'),
    render: renderComponent,
};

export const Portrait = {
    ...Example,
    name: 'Вертикальный символ',
    args: { ...Example.args, icon: 'users-male1_user-solid', 'symbol-size': '32px' },
};
