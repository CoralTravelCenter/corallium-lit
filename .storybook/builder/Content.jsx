import React, { useEffect, useRef, useState } from 'react';
import { Answer } from '../Answer.jsx';
import { Field, Markup, Section, Select, Toggle } from './Fields.jsx';
import { Icon } from './Icon.jsx';
import { imageUrl } from './model.js';
import { IconPicker, IconPreview } from './IconPicker.jsx';

export function Tag({ args, update, nested }) {
    return <>
        <Section title="Содержание">
            <Field label="Текст метки" value={args.text} change={text => update({ text })} />
            <IconPicker label="Иконка · необязательно" optional value={args.icon} change={icon => update({ icon })} />
        </Section>
        {!nested && <Markup wrapSection={args.wrapSection} update={update} />}
    </>;
}

export function NestedEditor({ parent, title, children, form }) {
    const [editing, edit] = useState(false);
    const trigger = useRef();
    const back = useRef();
    useEffect(() => {
        if (editing) back.current.focus();
    }, [editing]);
    return <>
        <div hidden={editing}>
            {children((content, onOpen) => <button className="cb-nested" onClick={event => {
                trigger.current = event.currentTarget;
                onOpen?.();
                edit(true);
            }}>{content}</button>)}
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

export function Card({ args, update, nested }) {
    const benefit = args.heading !== undefined;
    const parent = benefit ? 'Преимущество' : 'Характеристика';
    const graphic = args.graphic;
    return <NestedEditor parent={parent} title="Иконка"
        form={<Icon nested args={args.graphic} update={patch => update({ graphic: { ...args.graphic, ...patch } })} />}>
        {openIcon => <>
            <Section title="Содержание">
                {benefit && <Field label="Заголовок" value={args.heading} change={heading => update({ heading })} />}
                <Answer label="Описание" item={args.body} patch={patch => update({ body: { ...args.body, ...patch } })} />
                <Toggle label="Показывать иконку" checked={args.showIcon} change={showIcon => update({ showIcon })} />
                {args.showIcon && openIcon(<>
                    {graphic.source === 'url'
                        ? imageUrl(graphic.src) && <img key={graphic.src} src={graphic.src} alt="" width="24" height="24"
                            referrerPolicy="no-referrer" onError={event => { event.currentTarget.hidden = true; }} />
                        : <IconPreview key={graphic.icon} id={graphic.icon} />}
                    Иконка
                </>)}
            </Section>
            <Section title="Оформление">
                <Select label="Вариант" options={benefit ? ['light', 'accent', 'white'] : ['default', 'plain']}
                    labels={{ light: 'Светлый', accent: 'Акцентный', white: 'Белый', default: 'С подложкой', plain: 'Без подложки' }}
                    value={args.variant} change={variant => update({ variant })} />
                {benefit && <div role="group" aria-label="Расположение">
                    Расположение
                    <div className="cb-pair cb-layout">
                        {['default', 'header'].map(layout => {
                            const header = layout === 'header';
                            return <button key={layout} aria-pressed={args.layout === layout} onClick={() => update({ layout })}>
                                <svg viewBox="0 0 96 36" width="96" height="36" fill="currentColor" aria-hidden="true">
                                    <circle cx={header ? 10 : 84} cy={header ? 9 : 18} r={header ? 8 : 11} />
                                    <rect x={header ? 24 : 2} y="6" width="46" height="6" rx="3" />
                                    <path opacity=".5" d={header ? 'M2 21h92v3H2zM2 29h68v3H2z' : 'M2 19h62v3H2zM2 27h50v3H2z'} />
                                </svg>
                                {header ? 'У заголовка' : 'Справа'}
                            </button>;
                        })}
                    </div>
                </div>}
            </Section>
            {!nested && <Markup wrapSection={args.wrapSection} update={update} />}
        </>}
    </NestedEditor>;
}
