import { html } from 'lit';
import { expect } from 'storybook/test';
import { renderComponent } from './component.js';
import { renderAnswer, validHref } from '../.storybook/accordion.js';
import { groupDraft, textDraft, timerValue, buttonDraft, cardDraft, iconAttributes, iconDraft, tagDraft } from '../.storybook/builder/model.js';

export const builderParameters = { controls: { disable: true }, coralBuilder: true };

function validationMessage(component, args) {
    if (!args) return 'Проверьте настройки компонента.';
    if (component === 'coral-button' && args.action === 'a' && !validHref(args.actionUrl)) {
        return 'Проверьте адрес ссылки в конструкторе.';
    }
    if (component === 'coral-tag' && !args.text?.trim()) return 'Введите текст метки.';
    const graphic = component === 'coral-icon' ? args : args.showIcon && args.graphic;
    if (graphic) {
        const { src, icon } = iconAttributes(graphic);
        if (!src && !icon) return 'Выберите иконку или укажите адрес изображения.';
    }
}

function invalid(message) {
    return html`<main class="guide component-guide"><p role="status">${message}</p></main>`;
}

function wrap(element) {
    const section = element.ownerDocument.createElement('section');
    section.className = 'corallium coral-text-base';
    for (const child of element.childNodes) {
        if (child.nodeType === Node.TEXT_NODE && !child.textContent.trim()) {
            child.textContent = child.textContent.replaceAll('\n', '\n    ');
        }
    }
    element.replaceWith(section);
    section.append('\n    ', element, '\n');
}

function fillAction(action, model) {
    action.textContent = model.actionLabel.trim() || 'Забронировать';
    if (model.action === 'a') {
        action.setAttribute('href', model.actionUrl);
        if (model.newTab) {
            action.target = '_blank';
            action.rel = 'noopener noreferrer';
        }
    }
}

export function renderGenericContact(args, context) {
    return renderComponent({}, context, args.wrapSection ? wrap : undefined);
}

export function renderButton(args, context) {
    const model = buttonDraft(args);
    const message = validationMessage(context.component, model);
    if (message) return invalid(message);
    return renderComponent(model, context, element => {
        fillAction(element.querySelector('button, a'), model);
        if (model.wrapSection) wrap(element);
    });
}

export function renderIcon(args, context) {
    const model = iconDraft(args);
    if (!model) return invalid('Выберите иконку.');
    const attributes = iconAttributes(model);
    const message = validationMessage(context.component, model);
    if (message) return invalid(message);
    return renderComponent(attributes, context, element => {
        if (model.wrapSection) wrap(element);
    });
}

export function renderTag(args, context) {
    const model = tagDraft(args);
    const message = validationMessage(context.component, model);
    if (message) return invalid(message);
    return renderComponent(model, context, element => {
        if (model.wrapSection) wrap(element);
    });
}

export function renderCard(args, context) {
    const model = cardDraft(args, context.component === 'coral-benefit');
    if (!model) return invalid('Проверьте настройки карточки.');
    const attrs = iconAttributes(model.graphic);
    const message = validationMessage(context.component, model);
    if (message) return invalid(message);
    return renderComponent(model, context, element => {
        const icon = element.querySelector('coral-icon');
        if (model.showIcon) {
            for (const [key, value] of Object.entries(attrs)) {
                if (value && !(key === 'shape' && value === 'pill')) icon.setAttribute(key, value);
                else icon.removeAttribute(key);
            }
        } else {
            icon.previousSibling.remove();
            icon.remove();
        }
        const paragraph = element.querySelector('p');
        const body = model.body.lists ? element.ownerDocument.createElement('div') : paragraph;
        if (body !== paragraph) paragraph.replaceWith(body);
        renderAnswer(body, model.body);
        if (model.wrapSection) wrap(element);
    });
}

export async function checkBuilder({ canvasElement, canvas, component, args }) {
    const message = validationMessage(component, args);
    if (message) {
        await expect(canvas.getByRole('status')).toHaveTextContent(message);
        await expect(canvas.queryByText('Скопировать')).toBeNull();
        return;
    }
    const element = canvasElement.querySelector(component);
    await expect(element).toBeInTheDocument();
    await element.updateComplete;
    await expect(Boolean(element.closest('section.corallium'))).toBe(args.wrapSection);
    await expect(canvas.getByText('Скопировать')).toBeVisible();
    return element;
}

export const exampleGroup = groupDraft({
    items: [
        { actionLabel: 'Выбрать тур', disabled: false, primary: true },
        { actionLabel: 'Сравнить варианты', disabled: false },
    ],
});

function makeButton(doc, model, grouped) {
    const button = doc.createElement('coral-button');
    const action = doc.createElement(model.action);
    if (model.action === 'button') action.type = 'button';
    fillAction(action, model);
    button.append(action);
    button.toggleAttribute('disabled', model.disabled);
    if (grouped) button.toggleAttribute('primary', model.primary);
    else if (model.trait !== 'vivid') button.setAttribute('trait', model.trait);
    // Даже pill и large могут быть явным переопределением настроек группы.
    if (grouped ? model.ownShape : model.shape !== 'pill') button.setAttribute('shape', model.shape);
    if (grouped ? model.ownSize : model.size !== 'large') button.setAttribute('size', model.size);
    for (const key of ['icon-prefix', 'icon-suffix']) {
        if (model[key]) button.setAttribute(key, model[key]);
    }
    return button;
}

function fillGroup(group, model, indent) {
    group.replaceChildren();
    group.setAttribute('trait', model.trait);
    if (model.items.some(item => item.primary)) group.setAttribute('primary-trait', model['primary-trait']);
    else group.removeAttribute('primary-trait');
    group.setAttribute('size', model.size);
    group.setAttribute('shape', model.shape);
    for (const item of model.items) group.append('\n' + indent + '    ', makeButton(group.ownerDocument, item, true));
    group.append('\n' + indent);
}

function actionModel(component, args) {
    return component === 'coral-button-group' ? groupDraft(args) : textDraft(args, component === 'coral-timer');
}

function actionError(model) {
    if (!model) return 'Проверьте настройки компонента.';
    if (model.deadline !== undefined && !timerValue(model)) return 'Выберите дату и время окончания.';
    const items = model.items ?? (model.actions === 'group' ? model.group.items : null);
    if (items) {
        if (!items.length) return 'Добавьте хотя бы одну кнопку.';
        const index = items.findIndex(item => validationMessage('coral-button', item));
        if (index >= 0) return 'Проверьте адрес ссылки у кнопки №' + (index + 1) + '.';
    } else if (model.actions === 'single') return validationMessage('coral-button', model.button);
    else if (!model.heading.trim() && !model.body.answer.trim() && model.deadline === undefined) {
        return 'Введите заголовок, описание или добавьте кнопку.';
    }
}

export function renderActions(args, context) {
    const model = actionModel(context.component, args);
    const message = actionError(model);
    if (message) return invalid(message);
    const timer = context.component === 'coral-timer';
    return renderComponent(timer ? { timer: timerValue(model) } : {}, context, element => {
        if (model.items) {
            fillGroup(element, model, '');
        } else {
            const doc = element.ownerDocument;
            const heading = element.querySelector(timer ? '[slot="headline"]' : '[slot="heading"]');
            const body = doc.createElement(model.body.lists ? 'div' : 'p');
            body.slot = timer ? 'subline' : 'body';
            element.removeAttribute('id');
            element.replaceChildren();
            if (model.heading.trim()) {
                heading.textContent = model.heading;
                element.append('\n    ', heading);
            }
            if (model.body.answer.trim()) {
                renderAnswer(body, model.body);
                element.append('\n    ', body);
            }
            if (model.actions === 'single') {
                const button = makeButton(doc, model.button, false);
                button.slot = timer ? 'link' : 'actions';
                element.append('\n    ', button);
            } else if (model.actions === 'group') {
                const group = doc.createElement('coral-button-group');
                group.slot = 'actions';
                fillGroup(group, model.group, model.wrapSection ? '        ' : '    ');
                element.append('\n    ', group);
            }
            element.append('\n');
        }
        if (model.wrapSection) wrap(element);
    });
}

export async function checkActions(context) {
    const model = actionModel(context.component, context.args);
    const message = actionError(model);
    if (message) {
        await expect(context.canvas.getByRole('status')).toHaveTextContent(message);
        await expect(context.canvas.queryByText('Скопировать')).toBeNull();
        return;
    }
    const root = await checkBuilder(context);
    const items = model.items ?? (model.actions === 'group' ? model.group.items : model.actions === 'single' ? [model.button] : []);
    const buttons = root.querySelectorAll('coral-button');
    await expect(buttons).toHaveLength(items.length);
    for (const [index, button] of buttons.entries()) {
        await button.updateComplete;
        const item = items[index];
        const action = button.querySelector(item.action);
        await expect(action).toBeInTheDocument();
        if (item.action === 'a') await expect(action).toHaveAttribute('href', item.actionUrl);
        if (model.items || model.actions === 'group') {
            const group = model.group ?? model;
            await expect(button.trait).toBe(item.primary ? group['primary-trait'] : group.trait);
            await expect(button.size).toBe(item.ownSize ? item.size : group.size);
            await expect(button.shape).toBe(item.ownShape ? item.shape : group.shape);
        }
    }
    if (model.deadline !== undefined) {
        const value = timerValue(model);
        await expect(root).toHaveAttribute('timer', value);
        const clock = root.shadowRoot.querySelector('[role="timer"]');
        if (Date.parse(value) > Date.now()) await expect(clock).toBeVisible();
        else await expect(clock).toBeNull();
    } else {
        const content = root.querySelector('[slot="heading"],[slot="body"],button,a');
        await expect(content).toBeVisible();
    }
}
