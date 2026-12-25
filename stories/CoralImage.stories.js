import '../src/coral/lib/components/CoralImage/CoralImage.ts';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-image',
    title: 'Изображения и баннеры/Изображение',
    component: 'coral-image',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

export const Example = {
    name: 'Изображение',
    ...controlsFor('coral-image'),
    render: renderComponent,
};
