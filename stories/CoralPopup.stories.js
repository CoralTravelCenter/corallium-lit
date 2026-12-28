import '../src/coral/lib/components/CoralPopup/CoralPopup.ts';
import { expect, waitFor } from 'storybook/test';
import { componentDocs, controlsFor, prepareOffer, renderComponent } from './component.js';

export default {
    id: 'coral-popup',
    title: 'Всплывающие элементы/Всплывающее окно',
    component: 'coral-popup',
    tags: ['autodocs'],
    parameters: { docs: componentDocs },
};

const fields = {
    heading: 'Добавим к отелю авиабилеты?', description: 'Подберите удобные даты и подходящий рейс.',
    src: 'https://b2ccdn.coral.ru/content/only_flight-popup.webp', alt: 'Путешествие самолётом',
    benefits: '', actionLabel: 'Выбрать путешествие', actionUrl: 'https://www.coral.ru/', attention: '',
};

function popupControls(extra = {}) {
    const controls = controlsFor('coral-popup', { ...fields, ...extra });
    controls.argTypes.variant.control = { type: 'select', labels: { default: 'Обычное', text: 'Текстовое' } };
    return controls;
}

function preparePopup(popup, args) {
    prepareOffer(popup, args);
    const photo = popup.querySelector('[slot="visual"]');
    if (args.variant === 'text' || !args.src) photo.remove();
    else {
        photo.setAttribute('src', args.src);
        photo.alt = args.alt;
    }
    const list = popup.querySelector('[slot="benefit"]');
    list.replaceChildren();
    for (const text of args.benefits.split('\n').map(line => line.trim()).filter(Boolean)) {
        const item = popup.ownerDocument.createElement('li');
        item.textContent = text;
        list.append(item);
    }
    if (!list.children.length) list.remove();
    const note = popup.querySelector('[slot="attention"]');
    if (args.attention) note.textContent = args.attention;
    else note.remove();
    if (args.delay) {
        popup.id = 'story-travel-auto-popup';
        popup.setAttribute('auto-show', args.delay);
        popup.parentNode.querySelector('[data-open-popup]').dataset.openPopup = popup.id;
    }
}

export const Example = {
    name: 'Всплывающее окно',
    ...popupControls(),
    render: (args, context) => renderComponent(args, context, preparePopup),
    play: async ({ canvas, canvasElement, userEvent, args }) => {
        const popup = canvasElement.querySelector('coral-popup');
        await userEvent.click(canvas.getByRole('button', { name: 'Посмотреть предложение' }));
        await popup.updateComplete;
        const dialog = popup.shadowRoot.querySelector('dialog');
        await expect(dialog).toHaveAttribute('open');
        await expect(popup.querySelector('[slot="headline"]')?.textContent ?? '').toBe(args.heading);
        await expect(popup.querySelectorAll('li')).toHaveLength(args.benefits.split('\n').filter(line => line.trim()).length);
        await userEvent.click(dialog.querySelector('[part="popup-close"]'));
        await waitFor(() => expect(dialog.open).toBe(false));
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Text = {
    ...Example,
    name: 'Текстовое окно',
    args: {
        ...Example.args, variant: 'text', label: 'Документы для поездки', heading: 'Где найти документы?',
        description: 'Откройте раздел «Мои заказы» в личном кабинете и выберите поездку.', actionLabel: '',
    },
};

export const Benefits = {
    ...Example,
    name: 'Преимущества предложения',
    args: {
        ...Example.args, heading: 'Что входит в тур?', description: 'Всё для отдыха у моря в одной поездке.',
        benefits: 'Перелёт туда и обратно\nТрансфер до отеля\nПроживание с завтраками',
        attention: 'Проверьте состав услуг при выборе тура.',
    },
};

const automatic = popupControls({ delay: ['2000', '1000', '5000'] });
automatic.argTypes.delay.control = { type: 'select', labels: { 1000: '1 секунда', 2000: '2 секунды', 5000: '5 секунд' } };

export const AutoShow = {
    ...Example,
    ...automatic,
    name: 'Автопоказ с задержкой',
    play: async ({ canvasElement, canvas, args }) => {
        const popup = canvasElement.querySelector('coral-popup');
        await expect(popup).toHaveAttribute('auto-show', args.delay);
        await expect(canvas.getByRole('button', { name: 'Посмотреть предложение' })).toHaveAttribute('data-open-popup', popup.id);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};
