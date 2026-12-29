import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralBubble/CoralBubble.ts';
import { expect } from 'storybook/test';
import { componentDocs, controlsFor, renderComponent } from './component.js';

export default {
    id: 'coral-bubble',
    title: 'Всплывающие элементы/Плавающая кнопка',
    component: 'coral-bubble',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const controls = controlsFor('coral-bubble', { symbol: '☀', text: 'Пора на море' });

function prepareBubble(bubble, args) {
    bubble.querySelector('[slot="text"]').textContent = args.text;
    bubble.querySelector('[slot="icon"]').textContent = args.symbol;
    const url = args['redirect-to'];
    if (!URL.canParse(url) || new URL(url).protocol !== 'https:') bubble.removeAttribute('redirect-to');
    if (!bubble.hasAttribute('redirect-to')) {
        bubble.id = 'story-travel-bubble';
        const details = bubble.ownerDocument.createElement('p');
        details.id = 'story-travel-details';
        details.hidden = true;
        details.textContent = args.message ?? 'Подберите даты поездки и количество гостей.';
        bubble.after('\n    ', details);
    }
}

export const Example = {
    name: 'Плавающая кнопка',
    ...controls,
    render: (args, context) => renderComponent(args, context, prepareBubble),
    play: async ({ canvasElement, canvas, userEvent, args, globals }) => {
        args = typographyArgs(args, globals);
        const bubble = canvasElement.querySelector('coral-bubble');
        await bubble.updateComplete;
        const trigger = bubble.shadowRoot.querySelector('[part~="trigger"]');
        await expect(trigger).toBeVisible();
        await expect(bubble.querySelector('[slot="text"]').textContent).toBe(args.text);
        if (bubble.hasAttribute('redirect-to')) {
            await expect(trigger).toHaveAttribute('href', args['redirect-to']);
            await expect(trigger).toHaveAttribute('target', '_blank');
        } else {
            const details = canvasElement.querySelector('#story-travel-details');
            await userEvent.click(trigger);
            await expect(details).toBeVisible();
            await userEvent.click(trigger);
            await expect(details).not.toBeVisible();
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

const action = controlsFor('coral-bubble', {
    symbol: '?', text: 'Что взять с собой?', message: 'Возьмите паспорт, билеты и ваучер на заселение.',
});
action.argTypes['redirect-to'].table = { disable: true };

export const WithHandler = {
    ...Example,
    ...action,
    name: 'Кнопка с обработчиком',
    args: { ...action.args, 'redirect-to': '', label: 'Что взять с собой?' },
};

export const Teleport = {
    ...Example,
    name: 'Перенос в другой контейнер',
    parameters: {
        ...controls.parameters,
        exampleHtml: `<coral-bubble teleport-to="#travel-header"><span slot="icon"></span><span slot="text"></span></coral-bubble>
<div id="travel-header" style="container: coral-bubble-header / inline-size">
    <strong>Предложения для отдыха</strong>
</div>`,
    },
    play: async context => {
        await Example.play(context);
        const bubble = context.canvasElement.querySelector('coral-bubble');
        await expect(bubble.parentElement).toHaveAttribute('id', 'travel-header');
    },
};
