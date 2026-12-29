import '../src/coral/lib/components/CoralSlider/CoralSlider.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';
import { examples, singleSlide } from './examples.js';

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
    tags: ['!dev'],
    name: 'Один слайд',
    ...controls,
    args: { ...Example.args, layout: '1' },
    parameters: sliderParameters(singleSlide, ['gap', 'align', 'loop', 'nav', 'pager-scale']),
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
    tags: ['!dev'],
    ...Example,
    name: 'Бесконечная прокрутка',
    args: { ...Example.args, layout: '1', loop: true },
};

export const Dots = {
    tags: ['!dev'],
    ...Example,
    name: 'Навигация с точками',
    args: { ...Example.args, layout: '1' },
};

export const Continuous = {
    tags: ['!dev'],
    ...Example,
    name: 'Навигация со шкалой',
    args: { ...Example.args, 'pager-scale': 'continuous' },
};

export const Arrows = {
    tags: ['!dev'],
    ...Example,
    name: 'Только стрелки',
    args: { ...Example.args, 'pager-scale': 'off' },
};

export const WithoutArrows = {
    tags: ['!dev'],
    ...Example,
    name: 'Без стрелок',
    args: { ...Example.args, nav: 'off' },
};

const resorts = examples['coral-slider'].html;

function sliderParameters(markup, exclude = [], extra = {}) {
    const hidden = exclude.flatMap(key => [key, controls.argTypes[key].name]);
    const include = [...controls.parameters.controls.include, ...Object.entries(extra).flatMap(([key, field]) => [key, field.name])];
    return { exampleHtml: markup, controls: { include, exclude: hidden } };
}

async function checkPosition(slider, index, align = 'start') {
    const root = slider.shadowRoot;
    await waitFor(() => {
        const view = root.querySelector('[part="viewport"]').getBoundingClientRect();
        const slide = root.querySelectorAll('[part="slide"]')[index].getBoundingClientRect();
        const inset = (view.width - slide.width) * { start: 0, center: 0.5, end: 1 }[align];
        expect(Math.abs(slide.left - view.left - inset)).toBeLessThan(2);
    }, { timeout: 2500 });
}

const arrowControls = {
    arrowShape: { name: 'Форма стрелок', control: 'select', options: ['pill', 'rounded'], table: { category: 'Внешние кнопки' } },
    prevIcon: { name: 'Иконка назад', control: 'text', table: { category: 'Внешние кнопки' } },
    nextIcon: { name: 'Иконка вперёд', control: 'text', table: { category: 'Внешние кнопки' } },
};

export const External = {
    ...Example,
    name: 'Внешняя навигация',
    args: { ...Example.args, nav: 'off', layout: '1 / 2', arrowShape: 'pill', prevIcon: '', nextIcon: '' },
    argTypes: {
        ...Example.argTypes,
        ...arrowControls,
    },
    render: (args, context) => renderComponent(args, context, slider => {
        const arrows = slider.previousElementSibling.querySelectorAll('coral-nav-button');
        arrows.forEach((arrow, index) => {
            const icon = index ? args.nextIcon : args.prevIcon;
            if (icon) arrow.setAttribute('icon', icon);
            if (args.arrowShape !== 'pill') arrow.setAttribute('shape', args.arrowShape);
        });
    }),
    parameters: sliderParameters(`<div role="group" aria-label="Листать курорты">
    <coral-nav-button id="story-resorts-prev" preset="left" label="Предыдущий курорт"></coral-nav-button>
    <coral-nav-button id="story-resorts-next" preset="right" label="Следующий курорт"></coral-nav-button>
</div>
${resorts.replace('<coral-slider>', '<coral-slider prev-button="#story-resorts-prev" next-button="#story-resorts-next">')}`, ['nav', 'loop', 'align'], arrowControls),
    play: async ({ canvasElement, userEvent }) => {
        const slider = canvasElement.querySelector('coral-slider');
        const [prev, next] = canvasElement.querySelectorAll('coral-nav-button');
        await slider.updateComplete;
        await waitFor(() => expect(prev).toHaveAttribute('disabled'));
        const root = slider.shadowRoot;
        const slides = root.querySelectorAll('[part="slide"]');
        const visible = Math.round(root.querySelector('[part="viewport"]').clientWidth / slides[0].offsetWidth);
        const last = slides.length - visible;
        for (let index = 1; index <= last; index++) {
            await userEvent.click(next.shadowRoot.querySelector('button'));
            await checkPosition(slider, index);
            await expect(prev).not.toHaveAttribute('disabled');
        }
        await expect(next).toHaveAttribute('disabled');
        for (let index = last - 1; index >= 0; index--) {
            await userEvent.click(prev.shadowRoot.querySelector('button'));
            await checkPosition(slider, index);
        }
        await expect(prev).toHaveAttribute('disabled');
    },
};

export const Alignment = {
    ...Example,
    name: 'Выравнивание слайдов',
    args: { ...Example.args, layout: '1.5', loop: true, align: 'center' },
    parameters: sliderParameters(resorts, ['layout', 'loop']),
    play: async ({ canvasElement, args }) => {
        const slider = canvasElement.querySelector('coral-slider');
        await slider.updateComplete;
        await checkPosition(slider, 0, args.align);
        slider.next();
        await checkPosition(slider, 1, args.align);
        slider.prev();
        await checkPosition(slider, 0, args.align);
    },
};

export const Programmatic = {
    ...Example,
    name: 'Программное управление',
    args: { ...Example.args, layout: '2', loop: true, nav: 'off', 'pager-scale': 'off' },
    parameters: sliderParameters(`<div role="group" aria-label="Выбор курорта">
    <coral-button trait="pale"><button type="button" data-prev>Назад</button></coral-button>
    <coral-button><button type="button" data-select="2">К третьему курорту</button></coral-button>
    <coral-button trait="pale"><button type="button" data-next>Вперёд</button></coral-button>
</div>
${resorts.replace('<coral-slider>', '<coral-slider id="story-resorts-api">')}`, ['layout', 'align', 'nav']),
    play: async ({ canvasElement, canvas, userEvent }) => {
        const slider = canvasElement.querySelector('coral-slider');
        await slider.updateComplete;
        for (const [name, index] of [['Вперёд', 1], ['Назад', 0], ['К третьему курорту', 2]]) {
            await userEvent.click(canvas.getByRole('button', { name }));
            await checkPosition(slider, index);
        }
        slider.select(0);
        await checkPosition(slider, 0);
    },
};
