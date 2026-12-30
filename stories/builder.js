import { validationMessage, actionError, visualMessage } from '../.storybook/builder/validation.js';
import { visualDraft, widths, activeWidths, photoSets } from '../.storybook/builder/visualModel.js';
import { containerBreakpoints } from '../src/common/types.ts';
import { html } from 'lit';
import { expect } from 'storybook/test';
import { renderComponent } from './component.js';
import { renderAnswer, markupOptions, normalizeItems } from '../.storybook/accordion.js';
import { groupDraft, textDraft, timerValue, buttonDraft, cardDraft, iconAttributes, iconDraft, tagDraft } from '../.storybook/builder/model.js';

export const builderParameters = { controls: { disable: true }, coralBuilder: true };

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

function appendActions(element, model, timer = false) {
    const doc = element.ownerDocument;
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
            appendActions(element, model, timer);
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

export function visualArgs(tag, src, alt) {
    return visualDraft({
        photos: { wide: { src } }, alt, decorative: !alt, badges: [],
        heading: tag === 'coral-main-banner' ? 'Предновогодние скидки' : 'Mantera Resort & Congress',
        body: { answer: tag === 'coral-pictorial' ? 'Отдых у моря, прогулки по набережной и завтрак с видом на горы.' : '' },
        actions: tag === 'coral-pictorial' ? 'single' : 'none', group: exampleGroup,
        button: { actionLabel: 'Выбрать отель', disabled: false, action: 'a', actionUrl: '/hotels/' },
    }, tag);
}

function decoratePhoto(image, model) {
    const doc = image.ownerDocument;
    if (model.showPlace) {
        image.setAttribute('geotag', model.location.trim());
        image.setAttribute('geotag-place', model.place);
    }
    if (!model.badges.length) return;
    image.setAttribute('features-place', model.position);
    for (const { kind, tag, feature } of model.badges) {
        const node = doc.createElement('coral-' + kind);
        node.slot = 'features';
        if (kind === 'tag') {
            if (tag.icon) node.setAttribute('icon', tag.icon);
            node.textContent = tag.text;
        } else {
            if (feature.variant !== 'default') node.setAttribute('variant', feature.variant);
            if (feature.showIcon) {
                const icon = doc.createElement('coral-icon');
                icon.slot = 'icon';
                icon.setAttribute('aria-hidden', 'true');
                for (const [attr, value] of Object.entries(iconAttributes(feature.graphic))) {
                    if (value) icon.setAttribute(attr, value);
                }
                node.append(icon);
            }
            const body = doc.createElement(feature.body.lists ? 'div' : 'p');
            renderAnswer(body, feature.body);
            node.append(body);
        }
        image.append(node);
    }
}

function fillVisual(element, model, banner) {
    const doc = element.ownerDocument;
    const standard = banner && model.variant !== 'nlp';
    function append(node, slot) {
        node.slot = slot;
        element.append('\n    ', node);
    }
    function line(tag, slot, value) {
        if (!value.trim()) return;
        const node = doc.createElement(tag);
        node.textContent = value;
        append(node, slot);
    }
    for (const [theme, photos] of photoSets(model, banner)) {
        for (const key of activeWidths(model, photos)) {
            const image = doc.createElement('coral-image');
            image.setAttribute('src', photos[key].src.trim());
            image.setAttribute('alt', model.decorative ? '' : model.alt);
            if (standard) image.setAttribute('tone', photos[key].tone);
            if (!banner) decoratePhoto(image, model);
            append(image, model.variant === 'nlp' ? 'visual' : 'visual-' + key + (theme ? '-' + theme : ''));
        }
    }
    if (banner) {
        if (standard) {
            if (model.theme !== 'inherit') element.setAttribute('theme', model.theme);
            if (model.showPlace) line('span', 'geotag', model.location);
            line('span', 'preface', model.preface);
        } else element.setAttribute('variant', 'nlp');
        if (model.weight !== '600') element.setAttribute('line-weight', model.weight);
        for (const slot of ['preface', 'line', 'subline']) {
            if (slot === 'preface' && (!standard || !model.preface.trim())) continue;
            if (slot === 'subline' && !model.body.answer.trim()) continue;
            const width = model[slot + 'Width'].trim();
            if (width) element.setAttribute(slot + '-width', width);
        }
        line('h1', 'line', model.heading);
    } else {
        element.setAttribute('trait', model.trait);
        element.setAttribute('layout', model.layout);
        if (model.fraction) element.setAttribute('info-fraction', model.fraction === 'custom' ? model.custom.trim() : model.fraction);
        element.toggleAttribute('auto-height', model.autoHeight);
        line('h3', 'heading', model.heading);
    }
    if (model.body.answer.trim()) {
        const body = doc.createElement(model.body.lists ? 'div' : 'p');
        renderAnswer(body, model.body);
        append(body, banner ? 'subline' : 'body');
    }
    appendActions(element, model);
    element.append('\n');
}

function resizePreview(event) {
    const button = event.currentTarget;
    const group = button.parentElement;
    for (const item of group.children) item.setAttribute('aria-pressed', String(item === button));
    group.parentElement.style.setProperty('--visual-width', button.value);
}

export function renderVisual(args, context) {
    const tag = context.component;
    const model = visualDraft(args, tag);
    const message = visualMessage(model, tag);
    if (message) return invalid(message);
    const preview = renderComponent({}, context, element => {
        element.replaceChildren();
        for (const attr of element.getAttributeNames()) element.removeAttribute(attr);
        const standalone = tag === 'coral-image';
        if (standalone) {
            element.setAttribute('src', model.photos.wide.src.trim());
            element.setAttribute('alt', model.decorative ? '' : model.alt);
            decoratePhoto(element, model);
        } else fillVisual(element, model, tag === 'coral-main-banner');
        if (model.wrapSection) wrap(standalone ? element.parentElement : element);
    });
    return context.fragment ? preview : sizedPreview(preview);
}

export function sizedPreview(preview) {
    return html`<div class="visual-preview">
        <div class="visual-size" role="group" aria-label="Ширина предпросмотра">
            <button aria-pressed="true" value="" @click=${resizePreview}>Авто</button>
            ${Object.entries(widths).map(([key, label]) => html`<button aria-pressed="false"
                value=${(containerBreakpoints[key] || 390) + 'px'} @click=${resizePreview}>${label}</button>`)}
        </div>
        ${preview}
    </div>`;
}

export async function checkVisual(context) {
    const { component, args, canvas, canvasElement } = context;
    const model = visualDraft(args, component);
    const message = visualMessage(model, component);
    if (message) {
        await expect(canvas.getByRole('status')).toHaveTextContent(message);
        await expect(canvas.queryByText('Скопировать')).toBeNull();
        return;
    }
    const root = canvasElement.querySelector(component);
    await root.updateComplete;
    await expect(Boolean(root.closest('section.corallium'))).toBe(model.wrapSection);
    const photos = canvasElement.querySelectorAll('.demo coral-image');
    const count = photoSets(model, component === 'coral-main-banner')
        .reduce((sum, [, set]) => sum + activeWidths(model, set).length, 0);
    await expect(photos).toHaveLength(count);
    for (const photo of photos) await expect(photo).toHaveAttribute('alt', model.decorative ? '' : model.alt);
    await expect(canvas.getByText('Скопировать')).toBeVisible();
}

export const renderAccordion = (args, context) => renderComponent(args, context, first => {
    const parent = first.parentNode;
    first.remove();
    first.setAttribute('mode', args.mode);
    if (args.mode === 'single') first.setAttribute('name', args.name?.trim() || 'booking');
    else first.removeAttribute('name');
    if (args.icon) {
        const icon = first.ownerDocument.createElement('coral-icon');
        icon.slot = 'icon';
        icon.setAttribute('icon', args.icon);
        icon.setAttribute('icon-size', '24px');
        icon.setAttribute('symbol-size', '16px');
        first.append('    ', icon, '\n');
    }
    const { questionTag, answerTag, wrapSection, gap } = markupOptions(args);
    const doc = first.ownerDocument;
    const group = doc.createElement('div');
    group.className = 'coral-flex-col coral-gap-' + gap;
    if (wrapSection) {
        const section = doc.createElement('section');
        section.className = 'corallium coral-text-base';
        section.append('\n    ', group, '\n');
        parent.append(section);
    } else parent.append(group);

    const indent = wrapSection ? '    ' : '';
    const pad = '\n' + indent + '    ';
    normalizeItems(args.items, args.mode).forEach(row => {
        const { question, open } = row;
        const item = first.cloneNode(true);
        const summary = doc.createElement(questionTag);
        summary.slot = 'summary';
        summary.className = 'coral-heading-20';
        summary.textContent = question;
        const answer = doc.createElement(row.lists ? 'div' : answerTag);
        answer.className = 'coral-text-base';
        renderAnswer(answer, row);
        const icon = item.querySelector('[slot="icon"]');
        item.replaceChildren(pad + '    ', summary, pad + '    ', answer);
        if (icon) item.append(pad + '    ', icon);
        item.append(pad);
        item.toggleAttribute('open', open);
        group.append(pad, item);
    });
    group.append('\n' + indent);
});
