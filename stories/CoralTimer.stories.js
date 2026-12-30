import { builderParameters, checkActions, renderActions } from './builder.js';
import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralTimer/CoralTimer.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, prepareOffer, renderComponent } from './component.js';

export default {
    id: 'coral-timer',
    title: 'Таймер/Обратный отсчёт',
    component: 'coral-timer',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const controls = controlsFor('coral-timer', {
    heading: 'До конца раннего бронирования',
    description: 'Выберите отель и удобные даты для следующего путешествия.',
    actionLabel: 'Выбрать тур', actionUrl: 'https://www.coral.ru/',
});
controls.argTypes.timer.control = 'date';

export const Example = {
    name: 'Обратный отсчёт',
    ...controls,
    render: (args, context) => {
        const date = new Date(args.timer);
        const timer = args.timer != null && Number.isFinite(date.getTime()) ? date.toISOString() : '';
        return renderComponent({ ...args, timer }, context, prepareOffer);
    },
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const timer = canvasElement.querySelector('coral-timer');
        await timer.updateComplete;
        await expect(canvas.getByText('Скопировать')).toBeVisible();
        const clock = timer.shadowRoot.querySelector('[role="timer"]');
        if (new Date(args.timer).getTime() <= Date.now()) {
            await expect(clock).toBeNull();
            await expect(canvas.getByText('Срок предложения истёк. Таймер скрыт.')).toBeVisible();
            return;
        }
        await expect(clock).toBeVisible();
        await expect(timer).toHaveAttribute('timer', new Date(args.timer).toISOString());
        await expect(timer.querySelector('a')?.textContent ?? '').toBe(args.actionLabel);
        const seconds = clock.querySelectorAll('[part="value"]')[3];
        const initial = seconds.textContent;
        await waitFor(() => expect(seconds.textContent).not.toBe(initial), { timeout: 2500 });
    },
};

export const WithoutAction = {
    tags: ['!dev'],
    ...Example,
    name: 'Без кнопки',
    args: { ...Example.args, actionLabel: '', heading: 'До старта продаж', description: 'Скоро откроем бронирование на лето.' },
};

export const Expired = {
    ...Example,
    name: 'Завершённый отсчёт',
    parameters: { controls: { include: ['timer', controls.argTypes.timer.name] } },
    args: { ...Example.args, timer: Example.args.timer - 48 * 60 * 60 * 1000 },
};

export const Builder = {
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        heading: Example.args.heading, body: { answer: Example.args.description },
        actions: 'single', wrapSection: true, zone: 'moscow',
        deadline: new Date(Example.args.timer + 3 * 3600000).toISOString().slice(0, 16),
        button: { actionLabel: Example.args.actionLabel, actionUrl: Example.args.actionUrl, action: 'a', newTab: true, disabled: false },
    },
    render: renderActions,
    play: checkActions,
};

export const VisitorTime = {
    ...Builder,
    tags: ['!dev'],
    name: 'Местное время посетителя без кнопки',
    args: { ...Builder.args, zone: 'local', actions: 'none' },
    play: async context => {
        await checkActions(context);
        await expect(context.canvasElement.querySelector('coral-timer')).toHaveAttribute('timer', context.args.deadline);
    },
};
