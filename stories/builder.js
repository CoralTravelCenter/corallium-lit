import { html } from 'lit';
import { expect } from 'storybook/test';
import { renderComponent } from './component.js';
import { renderAnswer, validHref } from '../.storybook/accordion.js';
import { buttonDraft, cardDraft, iconAttributes, iconDraft, tagDraft } from '../.storybook/builder/model.js';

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

export function renderButton(args, context) {
    const model = buttonDraft(args);
    const message = validationMessage(context.component, model);
    if (message) return invalid(message);
    return renderComponent(model, context, element => {
        const action = element.querySelector('button, a');
        action.textContent = model.actionLabel.trim() || 'Забронировать';
        if (model.action === 'a') {
            action.setAttribute('href', model.actionUrl);
            if (model.newTab) {
                action.target = '_blank';
                action.rel = 'noopener noreferrer';
            }
        }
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
