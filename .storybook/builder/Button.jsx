import React from 'react';
import { Field, Markup, Section, Select, Toggle } from './Fields.jsx';

const labels = { trait: 'Оформление', shape: 'Форма', size: 'Размер' };

export function buttonDraft(args, types) {
    const { actionLabel, disabled, wrapSection, trait, shape, size } = args;
    if (typeof actionLabel === 'string' && typeof disabled === 'boolean' && typeof wrapSection === 'boolean'
        && Object.keys(labels).every(key => types[key]?.options?.includes(args[key]))) {
        return { actionLabel, disabled, wrapSection, trait, shape, size };
    }
}

export function Button({ args, update, reset, types }) {
    return <>
        <Section title="Содержание" reset={reset}>
            <Field label="Текст кнопки" value={args.actionLabel} placeholder="Забронировать"
                change={actionLabel => update({ actionLabel })} />
            <Toggle label="Отключена" checked={args.disabled} change={disabled => update({ disabled })} />
        </Section>
        <Section title="Оформление">
            {Object.entries(labels).map(([key, label]) => <Select key={key} label={label}
                value={args[key]} options={types[key].options} change={value => update({ [key]: value })} />)}
        </Section>
        <Markup wrapSection={args.wrapSection} update={update} />
    </>;
}
