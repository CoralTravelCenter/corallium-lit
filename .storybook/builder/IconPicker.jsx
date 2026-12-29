import React, { useEffect, useMemo, useRef, useState } from 'react';
import { iconGroups, searchIcons } from '../../stories/icon-catalog.js';
import { Select } from './Fields.jsx';

const categories = ['', ...iconGroups.map(group => group.title).sort((a, b) => a.localeCompare(b, 'ru'))];
const styles = ['thin', 'regular', 'solid'];
const names = { thin: 'Тонкое', regular: 'Обычное', solid: 'Сплошное' };
const page = 60;

export function IconPreview({ id }) {
    const [alternate, setAlternate] = useState(false);
    const [missing, setMissing] = useState(false);
    const file = alternate ? id.split(/--?/).join(id.includes('--') ? '-' : '--') : id;
    if (missing) return <span className="cb-missing" title="Нет предпросмотра">?</span>;
    return <img className="cb-icon-preview" loading="lazy" alt="" width="24" height="24"
        src={'https://b2ccdn.coral.ru/content/lib/corallium/icons/' + file + '.svg'}
        onError={() => alternate ? setMissing(true) : setAlternate(true)} />;
}

function Catalog({ value, select, close }) {
    const dialog = useRef();
    const results = useRef();
    const [query, search] = useState('');
    const [category, filter] = useState('');
    const [style, choose] = useState('');
    const [limit, show] = useState(page);

    useEffect(() => {
        const node = dialog.current;
        node.showModal();
        node.querySelector('input').focus();
        return () => node.close();
    }, []);
    const matches = useMemo(() => {
        const selected = style ? [style] : styles;
        return searchIcons(query, selected, category).flatMap(group => group.icons.flatMap(icon =>
            selected.filter(key => icon.styles[key]).map(key => ({
                id: icon.styles[key], name: icon.name, style: key, category: group.title,
            }))));
    }, [query, category, style]);
    useEffect(() => {
        show(page);
        results.current.scrollTop = 0;
    }, [query, category, style]);

    return <dialog ref={dialog} className="cb-catalog" aria-label="Выбор иконки"
        onCancel={close} onKeyDown={event => event.stopPropagation()}>
        <div className="cb-dialog-title">Выберите иконку
            <button type="button" aria-label="Закрыть каталог" onClick={close}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" />
                </svg>
            </button>
        </div>
        <div className="cb-filters">
            <label>Поиск<input type="search" placeholder="Например, самолёт" value={query}
                onChange={event => search(event.target.value)} /></label>
            <Select label="Категория" options={categories} labels={{ '': 'Все категории' }} value={category} change={filter} />
            <Select label="Начертание" options={['', ...styles]} labels={{ '': 'Все начертания', ...names }}
                value={style} change={choose} />
        </div>
        <small aria-live="polite">Найдено вариантов: {matches.length}</small>
        <div className="cb-results" ref={results}>
            {!matches.length && <p>Измените запрос или снимите фильтры.</p>}
            {matches.slice(0, limit).map(icon => <button key={icon.id} title={icon.category + ' · ' + icon.id}
                aria-label={icon.id} aria-pressed={value === icon.id} onClick={() => select(icon.id)}>
                <IconPreview id={icon.id} />
                <span>{icon.name}</span><small>{names[icon.style]}</small>
            </button>)}
            {matches.length > limit && <button className="cb-add" onClick={() => show(limit + page)}>Показать ещё</button>}
        </div>
    </dialog>;
}

function iconLabel(id) {
    const style = id.split(/--?/).at(-1);
    for (const group of iconGroups) {
        const icon = group.icons.find(icon => icon.styles[style] === id);
        if (!icon) continue;
        const words = icon.keywords.slice(group.title.length + 1).split(' ');
        const label = words[0][0].toUpperCase() + words[0].slice(1);
        return label + ' · ' + icon.name + ' · ' + names[style];
    }
    return 'Выбрать иконку';
}

export function IconPicker({ label, value, change, optional = false }) {
    const [open, setOpen] = useState(false);
    const trigger = useRef();
    const caption = useMemo(() => value ? iconLabel(value) : 'Выбрать иконку', [value]);
    function close() {
        setOpen(false);
        requestAnimationFrame(() => trigger.current?.focus());
    }
    return <div>
        <div className="cb-picker-label">{label}
            {optional && value && <button aria-label={'Убрать — ' + label} onClick={() => change('')}>Убрать</button>}
        </div>
        <button ref={trigger} className="cb-picker" aria-haspopup="dialog" title={value || undefined} aria-label={label + ' — ' + caption}
            onClick={() => setOpen(true)}>
            {value && <IconPreview id={value} key={value} />}
            <span>{caption}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3.5 3.5" />
            </svg>
        </button>
        {open && <Catalog value={value} select={id => { change(id); close(); }} close={close} />}
    </div>;
}
