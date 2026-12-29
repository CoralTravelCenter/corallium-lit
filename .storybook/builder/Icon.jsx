import React from 'react';
import { Field, Markup, Section, Select } from './Fields.jsx';
import { ColorField, ImageField } from './Inputs.jsx';
import { IconPicker } from './IconPicker.jsx';
import { validSize } from './model.js';

export function Icon({ args, update, reset }) {
    return <>
        <Section title="Содержание" reset={reset}>
            <Select label="Источник" options={['catalog', 'url']} labels={{ catalog: 'Каталог', url: 'По ссылке' }}
                value={args.source} change={source => update({ source })} />
            {args.source === 'url' ? <ImageField src={args.src} change={update} />
                : <IconPicker label="Иконка" value={args.icon} change={icon => update({ icon })} />}
        </Section>
        <Section title="Оформление">
            <div className="cb-pair">
                {['box', 'symbolSize'].map((key, i) => <div key={key}>
                    <Field label={i ? 'Символ, px' : 'Подложка, px'} inputMode="decimal" value={args[key]}
                        placeholder="Авто" change={value => update({ [key]: value })} />
                    {args[key] && !validSize(args[key]) && <div role="alert">Введите число больше нуля.</div>}
                </div>)}
            </div>
            <Select label="Форма" options={['pill', 'rounded']} labels={{ pill: 'Круг', rounded: 'Скруглённый квадрат' }}
                value={args.shape} change={shape => update({ shape })} />
            <ColorField label="Цвет подложки" value={args['back-color']} change={value => update({ 'back-color': value })} />
            <ColorField label="Цвет символа" value={args['fore-color']} change={value => update({ 'fore-color': value })} />
        </Section>
        {reset && <Markup wrapSection={args.wrapSection} update={update} />}
    </>;
}
