import React, { useEffect, useState } from 'react';
import { validButtonTraits } from '../../src/common/types.ts';
import { Answer } from '../Answer.jsx';
import { validHref } from '../accordion.js';
import { Button, ButtonDimensions, traitLabels } from './Button.jsx';
import { NestedEditor } from './Content.jsx';
import { Field, Markup, Section, Select, Toggle } from './Fields.jsx';
import { DateTimeField } from './Inputs.jsx';
import { SortableList } from './SortableList.jsx';
import { timerValue } from './model.js';

function GroupFields({ group, change, open }) {
    return <>
        <Section title="Кнопки" count={group.items.length}>
            <SortableList items={group.items} noun="кнопку" empty="Добавьте хотя бы одну кнопку."
                title={item => (item.primary ? 'Основная · ' : '') + (item.actionLabel.trim() || 'Забронировать')}
                create={item => ({ actionLabel: 'Новая кнопка', disabled: false, ...item, primary: false })}
                change={items => change({ items })}>
                {(item, index) => <>
                    <Toggle label="Основная кнопка" checked={item.primary} change={primary => change({
                        items: group.items.map((row, i) => ({ ...row, primary: primary && i === index })),
                    })} />
                    {open('Настроить кнопку', index)}
                    {item.action === 'a' && !validHref(item.actionUrl) && <div role="alert">Проверьте адрес ссылки.</div>}
                </>}
            </SortableList>
        </Section>
        <Section title="Оформление группы">
            <Select label="Обычные кнопки" options={validButtonTraits} labels={traitLabels}
                value={group.trait} change={trait => change({ trait })} />
            <Select label="Основная кнопка" options={validButtonTraits} labels={traitLabels}
                value={group['primary-trait']} change={value => change({ 'primary-trait': value })} />
            <ButtonDimensions args={group} update={change} />
        </Section>
    </>;
}

function Deadline({ args, update }) {
    const value = timerValue(args);
    const [expired, setExpired] = useState(false);
    useEffect(() => {
        let handle;
        function check() {
            const remaining = Date.parse(value) - Date.now();
            setExpired(remaining <= 0);
            if (remaining > 0) handle = setTimeout(check, Math.min(remaining, 86400000));
        }
        check();
        return () => clearTimeout(handle);
    }, [value]);
    return <Section title="Окончание предложения">
        <DateTimeField label="Дата и время" value={args.deadline} change={deadline => update({ deadline })} />
        <Select label="Часовой пояс" options={['moscow', 'local']} value={args.zone} change={zone => update({ zone })}
            labels={{ moscow: 'Москва (UTC+3)', local: 'Местное время посетителя' }} />
        <small>{args.zone === 'local' ? 'Отсчёт завершится в указанное время на устройстве посетителя.'
            : 'Отсчёт завершится одновременно для всех посетителей.'}</small>
        {!value ? <div role="alert">Выберите дату и время окончания.</div>
            : expired && <div role="status">Срок предложения истёк. Таймер скрыт.</div>}
    </Section>;
}

export function Actions({ args, update, children, owner, banner }) {
    const [index, setIndex] = useState(0);
    const standalone = !!args.items;
    const timer = args.deadline !== undefined;
    const grouped = standalone || args.actions === 'group';
    const group = standalone ? args : args.group;
    const change = patch => update(standalone ? patch : { group: { ...group, ...patch } });
    const button = grouped ? group.items[index] : args.button;
    const parent = owner || (standalone ? 'Группа кнопок' : timer ? 'Таймер' : 'Текст и заголовок');

    function editButton(patch) {
        const next = { ...button, ...patch };
        if (grouped) change({ items: group.items.map((item, i) => i === index ? next : item) });
        else update({ button: next });
    }

    return <NestedEditor parent={parent} title={grouped ? 'Кнопка ' + (index + 1) : 'Кнопка'}
        form={<Button nested grouped={grouped} linkOnly={timer} args={button} update={editButton} />}>
        {open => <>
            {children}
            {timer && <Deadline args={args} update={update} />}
            {!standalone && <Section title="Содержание">
                {banner && args.variant !== 'nlp' && <Field label="Надзаголовок" value={args.preface} change={preface => update({ preface })} />}
                <Field label="Заголовок" value={args.heading} change={heading => update({ heading })} />
                <Answer label={banner ? 'Подзаголовок' : 'Описание'} item={args.body} patch={patch => update({ body: { ...args.body, ...patch } })} />
                {timer
                    ? <Toggle label="Кнопка-ссылка" checked={args.actions === 'single'}
                        change={checked => update({ actions: checked ? 'single' : 'none' })} />
                    : <Select label="Действия" value={args.actions} options={['none', 'single', 'group']}
                        labels={{ none: 'Без кнопки', single: 'Одна кнопка', group: 'Группа кнопок' }}
                        change={actions => update({ actions })} />}
                {args.actions === 'single' && open(button.actionLabel.trim() || 'Забронировать')}
            </Section>}
            {grouped && <GroupFields group={group} change={change} open={(label, i) => open(label, () => setIndex(i))} />}
            <Markup wrapSection={args.wrapSection} update={update} />
        </>}
    </NestedEditor>;
}
