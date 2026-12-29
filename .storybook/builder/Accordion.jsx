import React from 'react';
import { answerTags, gaps, markupOptions, normalizeItems, questionTags } from '../accordion.js';
import { Answer } from '../Answer.jsx';
import { Field, Markup, Section, Select, Toggle } from './Fields.jsx';
import { SortableList } from './SortableList.jsx';

export function accordionDraft(args) {
    const { items, mode, name, icon, theme } = args;
    if (Array.isArray(items) && ['single', 'multi'].includes(mode)
        && ['inherit', 'dark', 'light', 'system'].includes(theme)
        && typeof name === 'string' && typeof icon === 'string') {
        return { items: normalizeItems(items, mode), mode, name, icon, theme, ...markupOptions(args) };
    }
}

export function Accordion({ args, update }) {
    const { mode, name, icon, theme } = args;
    const items = normalizeItems(args.items, mode);
    const markup = markupOptions(args);
    return <>
        <Section title="Содержание" count={items.length}>
            <SortableList items={items} change={items => update({ items })}
                noun="вопрос" empty="Вопросов пока нет" title={item => item.question || 'Новый вопрос'}
                create={item => ({ question: '', answer: '', ...item, open: false })}>
                {(item, index, expanded) => {
                    const patch = fields => update({ items: items.map((row, i) =>
                        i === index ? { ...row, ...fields } :
                            fields.open && mode === 'single' ? { ...row, open: false } : row) });
                    return <>
                        <Field label="Вопрос" value={item.question} change={question => patch({ question })} />
                        <Answer key={String(expanded)} expanded={expanded} item={item} patch={patch} />
                        <Toggle label="Открыт по умолчанию" checked={item.open} change={open => patch({ open })} />
                    </>;
                }}
            </SortableList>
        </Section>
        <Section title="Поведение">
            <div>Открытых ответов
                <div className="cb-segments">
                    {['single', 'multi'].map(value => <button key={value} aria-pressed={mode === value}
                        onClick={() => update({ mode: value, items: normalizeItems(items, value) })}>
                        {value === 'single' ? 'Один' : 'Несколько'}
                    </button>)}
                </div>
            </div>
            {mode === 'single' && <Field label="Имя группы" value={name} placeholder="booking" change={name => update({ name })} />}
        </Section>
        <Section title="Оформление">
            <Field label="Имя иконки" value={icon} placeholder="По умолчанию" change={icon => update({ icon })} />
            <label>Тема<select value={theme} onChange={event => update({ theme: event.target.value })}>
                <option value="inherit">Как на странице</option><option value="light">Светлая</option>
                <option value="dark">Тёмная</option><option value="system">Системная</option>
            </select></label>
        </Section>
        <Markup wrapSection={markup.wrapSection} update={update}>
            <div className="cb-pair">
                <Select label="Тег вопроса" value={markup.questionTag} options={questionTags} change={questionTag => update({ questionTag })} />
                <Select label="Тег ответа" value={markup.answerTag} options={answerTags} change={answerTag => update({ answerTag })} />
            </div>
            {items.some(item => item.lists) && <small>Для ответов со списками используется тег div.</small>}
            <label>Расстояние между блоками<select value={markup.gap} onChange={event => update({ gap: Number(event.target.value) })}>
                {gaps.map(gap => <option key={gap} value={gap}>{gap} px</option>)}
            </select></label>
        </Markup>
    </>;
}
