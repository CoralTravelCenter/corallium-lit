import React, { useEffect, useRef, useState } from 'react';
import { Answer } from '../Answer.jsx';
import { Field, Markup, Section, Select, Toggle } from './Fields.jsx';
import { Icon } from './Icon.jsx';
import { IconPicker } from './IconPicker.jsx';

export function Tag({ args, update, reset }) {
    return <>
        <Section title="Содержание" reset={reset}>
            <Field label="Текст метки" value={args.text} change={text => update({ text })} />
            <IconPicker label="Иконка" optional value={args.icon} change={icon => update({ icon })} />
        </Section>
        <Markup wrapSection={args.wrapSection} update={update} />
    </>;
}

function NestedEditor({ parent, title, children, form }) {
    const [editing, edit] = useState(false);
    const trigger = useRef();
    const back = useRef();
    useEffect(() => {
        if (editing) back.current.focus();
    }, [editing]);
    return <>
        <div hidden={editing}>
            {children(<button className="cb-nested" ref={trigger} onClick={() => edit(true)}>{title}</button>)}
        </div>
        {editing && <>
            <button className="cb-back" ref={back} onClick={() => {
                edit(false);
                requestAnimationFrame(() => trigger.current?.focus());
            }}>‹ {parent} / {title}</button>
            {form}
        </>}
    </>;
}

export function Card({ args, update, reset }) {
    const benefit = args.heading !== undefined;
    const parent = benefit ? 'Преимущество' : 'Характеристика';
    return <NestedEditor parent={parent} title="Иконка"
        form={<Icon args={args.graphic} update={patch => update({ graphic: { ...args.graphic, ...patch } })} />}>
        {openIcon => <>
            <Section title="Содержание" reset={reset}>
                {benefit && <Field label="Заголовок" value={args.heading} change={heading => update({ heading })} />}
                <Answer label="Описание" item={args.body} patch={patch => update({ body: { ...args.body, ...patch } })} />
                <Toggle label="Показывать иконку" checked={args.showIcon} change={showIcon => update({ showIcon })} />
                {args.showIcon && openIcon}
            </Section>
            <Section title="Оформление">
                <Select label="Вариант" options={benefit ? ['light', 'accent', 'white'] : ['default', 'plain']}
                    labels={{ light: 'Светлый', accent: 'Акцентный', white: 'Белый', default: 'С подложкой', plain: 'Без подложки' }}
                    value={args.variant} change={variant => update({ variant })} />
                {benefit && <Select label="Расположение" options={['default', 'header']}
                    labels={{ default: 'Обычное', header: 'Иконка рядом с заголовком' }}
                    value={args.layout} change={layout => update({ layout })} />}
            </Section>
            <Markup wrapSection={args.wrapSection} update={update} />
        </>}
    </NestedEditor>;
}
