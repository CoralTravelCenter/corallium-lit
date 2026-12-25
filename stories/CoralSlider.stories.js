import '../src/coral/lib/components/CoralSlider/CoralSlider.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';
import { singleSlide } from './examples.js';

export default {
    id: 'coral-slider',
    title: 'Слайдер/Слайдер',
    component: 'coral-slider',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const controls = controlsFor('coral-slider');
controls.argTypes.layout.control = { type: 'select', labels: {
    '1 / 2 / 3': 'От одной до трёх карточек', '1 / 2': 'Одна или две карточки', '1': 'По одной карточке',
} };
controls.argTypes.align.control = { type: 'select', labels: { start: 'По левому краю', center: 'По центру', end: 'По правому краю' } };
controls.argTypes.nav.control = { type: 'select', labels: { on: 'Показать', off: 'Скрыть' } };
controls.argTypes['pager-scale'].control = { type: 'select', labels: {
    discrete: 'Точки', continuous: 'Непрерывная шкала', off: 'Без индикатора',
} };

export const Example = {
    name: 'Слайдер',
    ...controls,
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, userEvent }) => {
        const slider = canvasElement.querySelector('coral-slider');
        await slider.updateComplete;
        await expect(canvas.getByText('Скопировать')).toBeVisible();
        const root = slider.shadowRoot;
        const slides = root.querySelectorAll('[part="slide"]');
        await expect(slides).toHaveLength(4);
        const pager = root.querySelector('coral-pager');
        if (args['pager-scale'] === 'off') await expect(pager).toBeNull();
        else {
            await expect(pager).toHaveAttribute('scale', args['pager-scale']);
            await pager.updateComplete;
        }
        const arrows = root.querySelectorAll('[part~="nav"]');
        await expect(arrows).toHaveLength(args.nav === 'on' ? 2 : 0);
        const dots = pager?.shadowRoot.querySelectorAll('[part~="dot"]');
        const first = slides[0].getBoundingClientRect().left;
        const atStart = slide => Math.abs(slide.getBoundingClientRect().left - first) < 1;
        // На узком экране боковые стрелки скрыты, но точки остаются доступны.
        const move = async (direction, index) => {
            const arrow = root.querySelector(`[part~="nav-${direction}"]`);
            if (arrow?.getClientRects().length) await userEvent.click(arrow.shadowRoot.querySelector('button'));
            else if (dots?.length) await userEvent.click(dots[index]);
            else slider[direction]();
            await waitFor(() => expect(atStart(slides[index])).toBe(true), { timeout: 2000 });
        };
        // В циклическом режиме проверяем переход с первого слайда на последний и обратно.
        await move(args.loop ? 'prev' : 'next', args.loop ? slides.length - 1 : 1);
        await move(args.loop ? 'next' : 'prev', 0);
    },
};

export const Single = {
    name: 'Один слайд',
    ...controls,
    args: { ...Example.args, layout: '1' },
    parameters: { ...controls.parameters, exampleHtml: singleSlide },
    render: renderComponent,
    play: async ({ canvasElement, canvas }) => {
        const slider = canvasElement.querySelector('coral-slider');
        await slider.updateComplete;
        await expect(slider.querySelectorAll('coral-slide')).toHaveLength(1);
        await expect(canvas.getByText('Паландокен')).toBeVisible();
        await expect(slider.shadowRoot.querySelector('coral-pager, coral-nav-button')).toBeNull();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Loop = {
    ...Example,
    name: 'Бесконечная прокрутка',
    args: { ...Example.args, layout: '1', loop: true },
};

export const Dots = {
    ...Example,
    name: 'Навигация с точками',
    args: { ...Example.args, layout: '1' },
};

export const Continuous = {
    ...Example,
    name: 'Навигация со шкалой',
    args: { ...Example.args, 'pager-scale': 'continuous' },
};

export const Arrows = {
    ...Example,
    name: 'Только стрелки',
    args: { ...Example.args, 'pager-scale': 'off' },
};

export const WithoutArrows = {
    ...Example,
    name: 'Без стрелок',
    args: { ...Example.args, nav: 'off' },
};
