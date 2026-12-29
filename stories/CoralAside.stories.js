import '../src/coral/lib/components/CoralAside/CoralAside.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, prepareOffer, renderComponent } from './component.js';

export default {
    id: 'coral-aside',
    title: 'Всплывающие элементы/Боковая панель',
    component: 'coral-aside',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const controls = controlsFor('coral-aside', {
    triggerText: 'Туры', triggerImage: '', heading: 'Время планировать отдых',
    description: 'Откройте подборку отелей для следующего путешествия.',
    src: 'https://b2ccdn.coral.ru/content/onl-widget.webp', alt: 'Иллюстрация предложения об отдыхе',
    actionLabel: 'Выбрать отель', actionUrl: 'https://www.coral.ru/',
});

controls.argTypes.alt.if = { arg: 'src' };

function prepareAside(aside, args) {
    prepareOffer(aside, args);
    const trigger = aside.querySelector('[slot="trigger"]');
    trigger.textContent = args.triggerText;
    if (args.triggerImage) {
        const image = aside.ownerDocument.createElement('img');
        image.slot = 'trigger-image';
        image.src = args.triggerImage;
        image.alt = '';
        trigger.before(image, '\n    ');
    }
    const photo = aside.querySelector('[slot="visual"]');
    if (args.src) {
        photo.src = args.src;
        photo.alt = args.alt;
    } else photo.remove();
}

export const Example = {
    name: 'Боковая панель',
    ...controls,
    render: (args, context) => renderComponent(args, context, prepareAside),
    play: async ({ canvasElement, canvas, userEvent, args }) => {
        const aside = canvasElement.querySelector('coral-aside');
        await aside.updateComplete;
        const trigger = aside.shadowRoot.querySelector('[part="trigger"]');
        await expect(aside.querySelector('[slot="trigger-image"]')?.getAttribute('src') ?? '').toBe(args.triggerImage);
        await userEvent.click(trigger);
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        const popup = aside.shadowRoot.querySelector('coral-popup');
        if (popup) {
            await popup.updateComplete;
            const dialog = popup.shadowRoot.querySelector('dialog');
            await expect(dialog).toHaveAttribute('open');
            await userEvent.click(dialog.querySelector('[part="popup-close"]'));
        } else {
            await expect(aside.shadowRoot.querySelector('aside')).toHaveAttribute('aria-hidden', 'false');
            trigger.focus();
            await userEvent.keyboard('{Escape}');
        }
        await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const ImageTrigger = {
    tags: ['!dev'],
    ...Example,
    name: 'Кнопка с картинкой',
    args: { ...Example.args, triggerImage: Example.args.src, triggerText: 'Акция' },
};

export const WithoutAction = {
    tags: ['!dev'],
    ...Example,
    name: 'Без кнопки действия',
    args: {
        ...Example.args, triggerText: 'Совет', label: 'Совет для поездки', heading: 'Перед вылетом',
        description: 'Проверьте время вылета и терминал в маршрутной квитанции.', actionLabel: '',
    },
};
