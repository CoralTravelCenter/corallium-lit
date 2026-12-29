import { typographyArgs } from './typography.js';
import '../src/coral/lib/components/CoralPopup/CoralPopup.ts';
import { expect, waitFor } from 'storybook/test';
import { examples } from './examples.js';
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
    controls.argTypes.src.if = { arg: 'variant', eq: 'default' };
    controls.argTypes.alt.if = { arg: 'variant', eq: 'default' };
    controls.argTypes['close-variant'].control = {
        type: 'select', labels: { auto: 'По типу окна', icon: 'Крестик', text: 'Кнопка «Закрыть»' },
    };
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
        const notice = popup.parentNode.querySelector('#story-travel-notice');
        if (notice) {
            popup.id = 'story-travel-guarded-popup';
            popup.setAttribute('guard-selectors', '#' + notice.id);
            notice.querySelector('span').textContent = args.notice;
        } else if (args.timeout) {
            popup.id = 'story-travel-session-popup';
            popup.setAttribute('session-timeout', args.timeout);
        } else popup.id = 'story-travel-auto-popup';
        popup.setAttribute('auto-show', args.delay);
        popup.parentNode.querySelector('[data-open-popup]').dataset.openPopup = popup.id;
    }
}

export const Example = {
    name: 'Всплывающее окно',
    ...popupControls(),
    render: (args, context) => renderComponent(args, context, preparePopup),
    play: async ({ canvas, canvasElement, userEvent, args, globals }) => {
        args = typographyArgs(args, globals);
        const popup = canvasElement.querySelector('coral-popup');
        await userEvent.click(canvas.getByRole('button', { name: 'Посмотреть предложение' }));
        await popup.updateComplete;
        const dialog = popup.shadowRoot.querySelector('dialog');
        await expect(dialog).toHaveAttribute('open');
        await expect(popup.querySelector('[slot="headline"]')?.textContent ?? '').toBe(args.heading);
        await expect(popup.querySelectorAll('li')).toHaveLength(args.benefits.split('\n').filter(line => line.trim()).length);
        const close = dialog.querySelector('[part~="popup-close"]');
        const text = args['close-variant'] === 'auto' ? args.variant === 'text' : args['close-variant'] === 'text';
        await expect(close).toHaveAccessibleName('Закрыть');
        await expect(close.textContent.trim()).toBe(text ? 'Закрыть' : '');
        await expect(Boolean(close.querySelector('svg'))).toBe(!text);
        await userEvent.click(close);
        await waitFor(() => expect(dialog.open).toBe(false));
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

export const Text = {
    tags: ['!dev'],
    ...Example,
    name: 'Текстовое окно',
    args: {
        ...Example.args, variant: 'text', label: 'Документы для поездки', heading: 'Где найти документы?',
        description: 'Откройте раздел «Мои заказы» в личном кабинете и выберите поездку.', actionLabel: '',
    },
};

export const Benefits = {
    tags: ['!dev'],
    ...Example,
    name: 'Преимущества предложения',
    args: {
        ...Example.args, heading: 'Что входит в тур?', description: 'Всё для отдыха у моря в одной поездке.',
        benefits: 'Перелёт туда и обратно\nТрансфер до отеля\nПроживание с завтраками',
        attention: 'Проверьте состав услуг при выборе тура.',
    },
};

function autoControls(extra) {
    const controls = popupControls({ delay: ['2000', '1000', '5000'], ...extra });
    controls.argTypes.delay.control = { type: 'select', labels: { 1000: '1 секунда', 2000: '2 секунды', 5000: '5 секунд' } };
    return controls;
}

export const AutoShow = {
    ...Example,
    ...autoControls(),
    name: 'Автопоказ с задержкой',
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const popup = canvasElement.querySelector('coral-popup');
        await expect(popup).toHaveAttribute('auto-show', args.delay);
        await expect(canvas.getByRole('button', { name: 'Посмотреть предложение' })).toHaveAttribute('data-open-popup', popup.id);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
};

const guarded = autoControls({ notice: 'Условия раннего бронирования обновились.' });
export const Guarded = {
    ...AutoShow,
    ...guarded,
    name: 'Условный автопоказ',
    parameters: {
        ...guarded.parameters,
        exampleHtml: `<aside id="story-travel-notice">
    <span></span>
    <coral-button trait="pale"><button type="button">Закрыть уведомление</button></coral-button>
</aside>
${examples['coral-popup'].html}`,
    },
    play: async context => {
        await AutoShow.play(context);
        const popup = context.canvasElement.querySelector('coral-popup');
        const notice = context.canvasElement.querySelector(popup.guardSelectors);
        await expect(notice).toBeVisible();
        await expect(notice.querySelector('span').textContent).toBe(typographyArgs(context.args, context.globals).notice);
        await expect(popup.shadowRoot.querySelector('dialog[open]')).toBeNull();
    },
};

const session = autoControls({ timeout: ['10000', '5000', '30000', '1800000'] });
session.argTypes.timeout.control = {
    type: 'select', labels: { 5000: '5 секунд', 10000: '10 секунд', 30000: '30 секунд', 1800000: '30 минут' },
};

export const Session = {
    ...AutoShow,
    ...session,
    name: 'Повторный показ',
    play: async context => {
        await AutoShow.play(context);
        const popup = context.canvasElement.querySelector('coral-popup');
        await expect(popup).toHaveAttribute('session-timeout', context.args.timeout);
        await expect(context.canvas.getByText(/без действий/)).toBeVisible();
    },
};
