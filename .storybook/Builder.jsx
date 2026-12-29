import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { STORY_ARGS_UPDATED } from 'storybook/internal/core-events';
import { useArgs, useChannel } from 'storybook/manager-api';
import { answerTags, builderId, gaps, markupOptions, normalizeItems, questionTags } from './accordion.js';
import { Answer } from './Answer.jsx';
import './builder.css';

const storageKey = 'coral.builder.accordion.v1';

function Field({ label, value, change, ...props }) {
    const ref = useRef();
    // Не возвращаем каретку назад при асинхронном подтверждении Args.
    useEffect(() => {
        if (document.activeElement !== ref.current) ref.current.value = value ?? '';
    }, [value]);
    return <label>{label}<input ref={ref} defaultValue={value} {...props}
        onChange={event => change(event.target.value)} /></label>;
}

function Toggle({ label, checked, change }) {
    return <label className="cb-toggle">{label}<input type="checkbox" role="switch"
        checked={checked} onChange={event => change(event.target.checked)} /></label>;
}

export function Builder({ active }) {
    const [story = {}, send, , defaults] = useArgs();
    const [draft, setDraft] = useState();
    const args = draft ?? story;
    const pending = useRef(null);
    const [editing, edit] = useState(-1);
    const [target, setTarget] = useState(-1);
    const [warning, warn] = useState(false);
    const initialized = useRef(false);
    const list = useRef();
    const drag = useRef(null);
    const previous = useRef();
    const order = useRef([]);
    const focus = useRef();
    const { mode, name, icon, theme, faq } = args;
    const items = normalizeItems(args.items, mode);
    const markup = markupOptions(args);
    function update(changes) {
        const next = { ...args, ...changes };
        pending.current = changes;
        setDraft(next);
        send(changes);
    }

    // Менеджер может отдать предыдущие Args до следующего рендера.
    // Не затираем быстрый ввод подтверждениями промежуточных значений.
    useChannel({
        [STORY_ARGS_UPDATED]: ({ storyId, args: confirmed }) => {
            if (storyId !== builderId) return;
            if (pending.current && !Object.entries(pending.current).every(([key, value]) =>
                JSON.stringify(confirmed[key]) === JSON.stringify(value))) return;
            pending.current = null;
            const rows = normalizeItems(confirmed.items, confirmed.mode);
            setDraft({ ...confirmed, items: rows });
            if (JSON.stringify(rows) !== JSON.stringify(confirmed.items)) send({ items: rows });
        },
    });

    useEffect(() => {
        if (!mode || initialized.current) return;
        initialized.current = true;
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey));
            if (Array.isArray(saved?.items) && ['single', 'multi'].includes(saved.mode)
                && ['inherit', 'dark', 'light', 'system'].includes(saved.theme)
                && typeof saved.name === 'string' && typeof saved.icon === 'string') {
                update({ ...markupOptions(saved), items: normalizeItems(saved.items, saved.mode), mode: saved.mode,
                    name: saved.name, icon: saved.icon, theme: saved.theme, faq: !!saved.faq });
            }
        } catch {
            warn(true);
        }
    }, [mode]);

    useEffect(() => {
        if (!draft) return;
        try {
            localStorage.setItem(storageKey, JSON.stringify({ items, mode, name, icon, theme, faq, ...markup }));
        } catch {
            warn(true);
        }
    }, [draft]);

    useEffect(() => {
        if (!focus.current) return;
        const { index, selector } = focus.current;
        list.current?.children[index]?.querySelector(selector)?.focus();
        focus.current = null;
    }, [args.items]);

    // Порядок при наведении временный. В Args записываем только результат drop.
    const indices = items.map((_, i) => i);
    if (drag.current && target >= 0) indices.splice(target, 0, indices.splice(drag.current.from, 1)[0]);
    const keys = order.current.length === items.length ? [...order.current] : items.map((_, i) => i);

    function rememberPositions() {
        previous.current = new Map(Array.from(list.current.children, node => [node, node.getBoundingClientRect().top]));
    }

    useLayoutEffect(() => {
        if (!previous.current || !list.current) return;
        const before = previous.current;
        previous.current = null;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        for (const node of list.current.children) {
            node.getAnimations().forEach(animation => animation.cancel());
            const dy = before.get(node) - node.getBoundingClientRect().top;
            if (dy) node.animate([{ transform: `translateY(${dy}px)` }, { transform: 'translateY(0)' }],
                { duration: 190, easing: 'cubic-bezier(.2,.8,.2,1)' });
        }
    }, [target, args.items]);

    function finishDrag(commit) {
        if (!drag.current) return;
        const { from } = drag.current;
        rememberPositions();
        drag.current = null;
        setTarget(-1);
        if (commit) move(from, target);
    }

    if (!active || !mode) return null;
    function insert(index, item) {
        const next = [...items];
        order.current = [];
        next.splice(index, 0, { question: '', answer: '', ...item, open: false });
        focus.current = { index, selector: 'input' };
        edit(index);
        update({ items: next });
    }
    function move(from, to) {
        if (from < 0 || from === to || to < 0 || to >= items.length) return;
        const next = [...items];
        rememberPositions();
        keys.splice(to, 0, keys.splice(from, 1)[0]);
        order.current = keys;
        next.splice(to, 0, next.splice(from, 1)[0]);
        edit(next.indexOf(items[editing]));
        focus.current = { index: to, selector: '.cb-grip' };
        update({ items: next });
    }
    return <div className="cb">
        <section>
            <header>Содержание <small>{items.length}</small>
                <button onClick={() => { edit(-1); update(defaults); }}>Сбросить</button>
            </header>
            {warning && <p role="status">Черновик не удалось сохранить в браузере.</p>}
            {/* Пока карточки движутся, события получает неподвижный список. */}
            <div ref={list} data-sorting={target >= 0} onDragOver={event => {
                if (!drag.current) return;
                event.preventDefault();
                const y = event.clientY - list.current.getBoundingClientRect().top;
                const index = drag.current.bottoms.findIndex(bottom => y < bottom);
                const next = index < 0 ? items.length - 1 : index;
                if (next !== target) {
                    rememberPositions();
                    setTarget(next);
                }
            }} onDrop={event => {
                event.preventDefault();
                finishDrag(true);
            }}>
                {indices.map((index, position) => {
                    const item = items[index];
                    const expanded = editing === index;
                    const patch = fields => update({ items: items.map((row, i) =>
                        i === index ? { ...row, ...fields } :
                            fields.open && mode === 'single' ? { ...row, open: false } : row) });
                    return <article key={keys[index]} data-target={drag.current?.from === index}>
                        <div className="cb-row">
                            <button className="cb-grip" draggable title="Перетащите или используйте стрелки ↑ и ↓"
                                aria-label={`Переместить вопрос ${index + 1} стрелками вверх или вниз`}
                                onDragStart={event => {
                                    const top = list.current.getBoundingClientRect().top;
                                    drag.current = {
                                        from: index,
                                        bottoms: Array.from(list.current.children, node => node.getBoundingClientRect().bottom - top),
                                    };
                                    event.dataTransfer.setDragImage(event.currentTarget.closest('article'), 14, 20);
                                    setTarget(index);
                                    event.dataTransfer.setData('text/plain', String(index));
                                    event.dataTransfer.effectAllowed = 'move';
                                }}
                                onDragEnd={() => finishDrag(false)}
                                onKeyDown={event => {
                                    if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
                                    event.preventDefault();
                                    move(index, index + (event.key === 'ArrowUp' ? -1 : 1));
                                }}><span /></button>
                            <button aria-expanded={expanded} onClick={() => edit(expanded ? -1 : index)}>
                                <small>{position + 1}</small><span>{item.question || 'Новый вопрос'}</span>
                            </button>
                        </div>
                        <div className="cb-fold" inert={expanded ? undefined : ""}>
                            <div><div className="cb-fields">
                                <Field label="Вопрос" value={item.question} change={question => patch({ question })} />
                                <Answer key={String(expanded)} expanded={expanded} item={item} patch={patch} />
                                <Toggle label="Открыт по умолчанию" checked={item.open} change={open => patch({ open })} />
                                <footer>
                                    <button onClick={() => insert(index + 1, item)}>Дублировать</button>
                                    <button onClick={() => {
                                        order.current = [];
                                        edit(-1);
                                        update({ items: items.filter((_, i) => i !== index) });
                                    }}>Удалить</button>
                                </footer>
                            </div></div>
                        </div>
                    </article>;
                })}
            </div>
            <button className="cb-add" onClick={() => insert(items.length)}>＋ Добавить вопрос</button>
        </section>
        <section>
            <header>Поведение</header>
            <div>Открытых ответов</div>
            <div className="cb-segments">
                {['single', 'multi'].map(value => <button key={value} aria-pressed={mode === value}
                    onClick={() => update({ mode: value, items: normalizeItems(items, value) })}>
                    {value === 'single' ? 'Один' : 'Несколько'}
                </button>)}
            </div>
            {mode === 'single' && <Field label="Имя группы" value={name} placeholder="booking" change={name => update({ name })} />}
            <Toggle label="Разметка FAQ" checked={faq} change={faq => update({ faq })} />
        </section>
        <section>
            <header>Оформление</header>
            <Field label="Имя иконки" value={icon} placeholder="По умолчанию" change={icon => update({ icon })} />
            <label>Тема<select value={theme} onChange={event => update({ theme: event.target.value })}>
                <option value="inherit">Как на странице</option><option value="light">Светлая</option>
                <option value="dark">Тёмная</option><option value="system">Системная</option>
            </select></label>
        </section>
        <section>
            <header>HTML-разметка</header>
            <label>Тег вопроса<select value={markup.questionTag} onChange={event => update({ questionTag: event.target.value })}>
                {questionTags.map(tag => <option key={tag}>{tag}</option>)}
            </select></label>
            <label>Тег ответа<select value={markup.answerTag} onChange={event => update({ answerTag: event.target.value })}>
                {answerTags.map(tag => <option key={tag}>{tag}</option>)}
            </select></label>
            <Toggle label="Оборачивать в секцию" checked={markup.wrapSection} change={wrapSection => update({ wrapSection })} />
            <label>Расстояние между блоками<select value={markup.gap} onChange={event => update({ gap: Number(event.target.value) })}>
                {gaps.map(gap => <option key={gap} value={gap}>{gap} px</option>)}
            </select></label>
        </section>
    </div>;
}
