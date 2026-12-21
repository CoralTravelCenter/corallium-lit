import '../src/coral/lib/components/CoralImage/CoralImage.ts';
import { controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-image',
    title: 'Изображения и баннеры/Изображение',
    component: 'coral-image',
};

export const Example = {
    name: 'Изображение',
    ...controlsFor('coral-image'),
    render: renderComponent,
};
