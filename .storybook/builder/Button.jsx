import React from 'react';
import { validButtonShapes, validButtonSizes, validButtonTraits } from '../../src/common/types.ts';
import { Field, Markup, Section, Select, Toggle } from './Fields.jsx';
import { LinkField, ResponsiveField } from './Inputs.jsx';
import { IconPicker } from './IconPicker.jsx';

export function Button({ args, update, reset }) {
    return <>
        <Section title="Содержание" reset={reset}>
            <Field label="Текст кнопки" value={args.actionLabel} placeholder="Забронировать"
                change={actionLabel => update({ actionLabel })} />
            {['icon-prefix', 'icon-suffix'].map((key, index) => <IconPicker key={key} optional
                label={index ? 'Иконка справа' : 'Иконка слева'} value={args[key]} change={value => update({ [key]: value })} />)}
        </Section>
        <Section title="Поведение">
            <Select label="Тип действия" value={args.action} options={['button', 'a']}
                labels={{ button: 'Кнопка', a: 'Ссылка' }} change={action => update({ action })} />
            {args.action === 'a' && <LinkField value={args.actionUrl} newTab={args.newTab}
                change={actionUrl => update({ actionUrl })} toggle={newTab => update({ newTab })} />}
            <Toggle label="Отключена" checked={args.disabled} change={disabled => update({ disabled })} />
        </Section>
        <Section title="Оформление">
            <Select label="Вариант" options={validButtonTraits} value={args.trait} change={trait => update({ trait })}
                labels={{ vivid: 'Яркая', pale: 'Светлая', ghost: 'Прозрачная', inline: 'В тексте' }} />
            <Select label="Форма" options={validButtonShapes} value={args.shape} change={shape => update({ shape })}
                labels={{ pill: 'Капсула', rounded: 'Скруглённая' }} />
            <ResponsiveField label="Размер" options={validButtonSizes} value={args.size} change={size => update({ size })}
                labels={{ large: 'Большой', medium: 'Средний', small: 'Маленький' }} />
        </Section>
        <Markup wrapSection={args.wrapSection} update={update} />
    </>;
}
