import { validHref } from '../accordion.js';
import { iconAttributes, timerValue } from './model.js';
import { visualError } from './visualModel.js';

export function validationMessage(component, args) {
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

export function actionError(model) {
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

export function visualMessage(model, tag) {
    if (!model) return 'Проверьте настройки изображения.';
    const error = visualError(model, tag);
    if (error) return error;
    if (tag !== 'coral-main-banner') {
        for (const [i, row] of model.badges.entries()) {
            const item = row[row.kind];
            const message = validationMessage('coral-' + row.kind, item);
            if (message) return 'Элемент №' + (i + 1) + '. ' + message;
            if (row.kind === 'feature' && !item.body.answer.trim()) return 'Заполните характеристику №' + (i + 1) + '.';
        }
    }
    if (model.actions && model.actions !== 'none') return actionError(model);
}
