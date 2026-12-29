import '../src/coral/lib/components/CoralCollection/CoralCollection.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-collection',
    title: 'Карточки и контент/Коллекция карточек',
    component: 'coral-collection',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const controls = controlsFor('coral-collection', {
    titleText: 'Горнолыжные курорты Турции',
});
controls.argTypes['pager-scale'].if = { arg: 'overflow', eq: 'scroll' };
controls.argTypes.layout.control = {
    type: 'select',
    labels: {
        '1 strict': 'Одна колонка',
        '1 strict / 2 strict': 'До двух колонок',
        '1 strict / 2 strict / 3 strict': 'До трёх колонок',
        '1 strict / 2 strict / 4 strict': 'До четырёх колонок',
        '1 strict / 2 auto / 3 auto': 'До трёх колонок по содержимому',
    },
};

export const Example = {
    name: 'Коллекция карточек',
    ...controls,
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, userEvent }) => {
        const collection = canvasElement.querySelector('coral-collection');
        await collection.updateComplete;
        const cards = collection.querySelectorAll('coral-pictorial');
        await expect(cards).toHaveLength(4);
        for (const [index, card] of cards.entries()) {
            await card.updateComplete;
            const layout = args['items-layout'] === 'alternate' ? (index % 2 ? 'alt' : 'normal') : args['items-layout'];
            await expect(card).toHaveAttribute('layout', layout);
            await expect(card).toHaveAttribute('trait', args['items-trait']);
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
        if (args.overflow !== 'scroll') return;
        const list = collection.shadowRoot.querySelector('[part="items"]');
        if (list.scrollWidth <= list.clientWidth) return;
        const pager = await waitFor(() => {
            const element = collection.shadowRoot.querySelector('coral-pager');
            if (!element) throw new Error('Панель прокрутки ещё не появилась');
            return element;
        });
        await pager.updateComplete;
        await expect(pager.scale).toBe(args['pager-scale']);
        const arrow = preset => pager.shadowRoot.querySelector(`[preset="${preset}"]`).shadowRoot.querySelector('button');
        await userEvent.click(arrow('right'));
        await waitFor(() => expect(list.scrollLeft).toBeGreaterThan(cards[1].offsetLeft - cards[0].offsetLeft - 2));
        await userEvent.click(arrow('left'));
        await waitFor(() => expect(list.scrollLeft).toBeLessThanOrEqual(1));
    },
};

export const TwoColumns = {
    tags: ['!dev'],
    ...Example,
    name: 'Две колонки',
    args: { ...Example.args, layout: '1 strict / 2 strict' },
};

export const FourColumns = {
    tags: ['!dev'],
    ...Example,
    name: 'Четыре колонки',
    args: { ...Example.args, layout: '1 strict / 2 strict / 4 strict' },
};

export const AutoColumns = {
    tags: ['!dev'],
    ...Example,
    name: 'Ширина по содержимому',
    args: { ...Example.args, layout: '1 strict / 2 auto / 3 auto' },
};

export const Alternate = {
    ...Example,
    name: 'Чередование сторон',
    args: { ...Example.args, layout: '1 strict', 'items-layout': 'alternate' },
};

export const Scroll = {
    ...Example,
    name: 'Прокрутка с точками',
    args: { ...Example.args, overflow: 'scroll' },
};

export const Continuous = {
    tags: ['!dev'],
    ...Example,
    name: 'Прокрутка со шкалой',
    args: { ...Scroll.args, 'pager-scale': 'continuous' },
};

export const Arrows = {
    tags: ['!dev'],
    ...Example,
    name: 'Только стрелки',
    args: { ...Scroll.args, 'pager-scale': 'off' },
};
