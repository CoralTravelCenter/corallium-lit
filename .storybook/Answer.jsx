import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { listTypes, renderAnswer, validHref } from './accordion.js';

const tools = [
    ['bold', 'Полужирный', 'B', 'M6 4h7a4 4 0 0 1 0 8H6zm0 8h8a4 4 0 0 1 0 8H6z'],
    ['italic', 'Курсив', 'I', 'M11 4h8M5 20h8M15 4 9 20'],
    ['link', 'Добавить ссылку', 'K', 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2'],
    ['unlink', 'Убрать ссылку', '', 'M12 5l1-1a5 5 0 0 1 7 7l-1 1M5 12l-1 1a5 5 0 0 0 7 7l1-1M3 3l18 18'],
    ['ul', 'Маркированный список', '', 'M4 5h1M4 12h1M4 19h1M10 5h11M10 12h11M10 19h11'],
    ['ol', 'Нумерованный список', '', 'M3 4l2-1v6M3 9h4M3 15a2 2 0 1 1 4 0l-4 5h4M11 6h10M11 17h10'],
    ['plain', 'Список без маркеров', '', 'M3 5h18M3 12h13M3 19h16'],
];

function selection(root) {
    const sel = window.getSelection();
    if (!sel.rangeCount || !root.contains(sel.getRangeAt(0).commonAncestorContainer)) return;
    const range = sel.getRangeAt(0);
    const before = range.cloneRange();
    before.selectNodeContents(root);
    before.setEnd(range.startContainer, range.startOffset);
    const start = before.toString().length;
    return { start, end: start + range.toString().length };
}

function restore(root, { start, end }) {
    const range = document.createRange();
    range.selectNodeContents(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let offset = 0;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const next = offset + node.length;
        if (start >= offset && start <= next) range.setStart(node, start - offset);
        if (end <= next) {
            range.setEnd(node, end - offset);
            break;
        }
        offset = next;
    }
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
}

function shift(spans = [], from, to, delta) {
    return spans.flatMap(span => {
        if (span.end <= from) return [span];
        if (span.start >= to) return [{ ...span, start: span.start + delta, end: span.end + delta }];
        if (span.start >= from && span.end <= to) return [];
        return [{ ...span, start: Math.min(span.start, from),
            end: span.end > to ? span.end + delta : from }];
    });
}

export function Answer({ item, patch, expanded = true, label = 'Ответ' }) {
    const input = useRef();
    const [selected, select] = useState({ start: 0, end: 0 });
    const [form, setForm] = useState();
    const [error, setError] = useState('');
    const { answer, links = [] } = item;
    const { start, end } = selected;
    const lines = answer.split('\n');
    const lists = item.lists ?? lines.map(() => '');
    const lineAt = offset => answer.slice(0, offset).split('\n').length - 1;
    function blockStart(row) {
        while (lists[row] === 'break') row--;
        return row;
    }
    const first = blockStart(lineAt(start));
    const last = lineAt(Math.max(start, end - 1));
    const contains = span => start >= span.start && end <= span.end && start < span.end;
    const current = links.find(contains);
    const hasText = !!answer.slice(start, end).trim();
    const overlap = links.some(link => start < link.end && end > link.start);
    const enabled = { bold: hasText, italic: hasText, link: current || (hasText && !overlap), unlink: current };
    const active = { bold: item.bold?.some(contains), italic: item.italic?.some(contains), link: !!current };

    for (const type of listTypes) {
        enabled[type] = !form;
        active[type] = lists.slice(first, last + 1).every(value => value === type || value === 'break');
    }

    // Args приходят повторно после подтверждения из iframe. Не сбрасываем выделение.
    const content = JSON.stringify([answer, item.lists, item.links, item.bold, item.italic]);
    useLayoutEffect(() => {
        const root = input.current;
        const saved = selection(root);
        renderAnswer(root, item, true);
        if (saved && saved.end <= answer.length) restore(root, saved);
    }, [content]);

    useEffect(() => {
        if (!expanded) return;
        function read() {
            const next = selection(input.current);
            if (next) select(next);
        }
        document.addEventListener('selectionchange', read);
        return () => document.removeEventListener('selectionchange', read);
    }, [expanded]);

    function close() {
        setForm(null);
        setError('');
        input.current.focus();
        restore(input.current, selected);
    }

    function apply(key) {
        if (!enabled[key]) return;
        if (key === 'link') {
            setError('');
            setForm(current ?? { start, end, href: '', newTab: false });
            return;
        }
        if (listTypes.includes(key)) {
            patch({ lists: lists.map((type, row) =>
                row < first || row > last || type === 'break' ? type : active[key] ? '' : key) });
        } else if (key === 'unlink') {
            patch({ links: links.filter(link => link !== current) });
        } else {
            const spans = item[key] ?? [];
            const next = active[key] ? spans.flatMap(span => {
                if (!contains(span)) return [span];
                return [{ start: span.start, end: start }, { start: end, end: span.end }]
                    .filter(part => part.start < part.end);
            }) : [...spans, { start, end }];
            patch({ [key]: next });
        }
        close();
    }

    function save(event) {
        event.preventDefault();
        const href = form.href.trim();
        if (!validHref(href)) {
            setError('Проверьте адрес, например https://coral.ru/');
            return;
        }
        const next = links.filter(link => link.start !== form.start);
        next.push({ ...form, href });
        patch({ links: next.sort((a, b) => a.start - b.start) });
        close();
    }

    // Браузер может представить перенос строки как div, у которого нет символа переноса в textContent.
    function insertText(text, soft = false) {
        const root = input.current;
        const sel = window.getSelection();
        if (!selection(root)) return;
        const range = sel.getRangeAt(0);
        range.deleteContents();
        const node = document.createTextNode(text);
        range.insertNode(node);
        sel.collapse(node, node.length);
        change(soft);
    }

    function change(soft = false) {
        const root = input.current;
        const value = root.textContent;
        const caret = selection(root)?.end ?? value.length;
        const delta = value.length - answer.length;
        let from = 0;
        while (from < caret && answer[from] === value[from]) from++;
        const fields = { answer: value };
        if (item.lists) {
            const row = lineAt(from);
            const inserted = value.slice(from, caret).split('\n').length - 1;
            const next = lists.slice();
            const type = soft ? 'break' : lists[blockStart(row)];
            next.splice(row + 1, lineAt(caret - delta) - row, ...Array(inserted).fill(type));
            fields.lists = next;
        }
        for (const key of ['links', 'bold', 'italic']) {
            if (item[key]) fields[key] = shift(item[key], from, caret - delta, delta);
        }
        patch(fields);
    }

    return <div className="cb-answer" onKeyDown={event => {
        if (form && event.key === 'Escape') {
            event.stopPropagation();
            close();
        }
    }}>
        {label}
        <div className="cb-editor">
            <div className="cb-tools" role="group" aria-label={label === 'Ответ' ? 'Форматирование ответа' : 'Форматирование описания'}>
                {tools.map(([key, title, shortcut, path]) => {
                    const label = key === 'link' && current ? 'Изменить ссылку' : title;
                    return <button key={key} type="button" aria-label={label}
                        title={shortcut ? label + ' (⌘/Ctrl+' + shortcut + ')' : label}
                        aria-pressed={key === 'unlink' ? undefined : !!active[key]}
                        disabled={!enabled[key]} onMouseDown={event => event.preventDefault()}
                        onClick={() => apply(key)}>
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth={key === 'bold' ? 3 : 2} strokeLinecap="round" strokeLinejoin="round"
                            aria-hidden="true"><path d={path} /></svg>
                    </button>;
                })}
            </div>
            {form && <form onSubmit={save}>
                <label>Адрес<input aria-invalid={Boolean(error)} autoFocus placeholder="https://" value={form.href}
                    onChange={event => { setError(''); setForm({ ...form, href: event.target.value }); }} /></label>
                {error && <div role="alert">{error}</div>}
                <label className="cb-toggle">В новой вкладке<input type="checkbox" checked={form.newTab}
                    onChange={event => setForm({ ...form, newTab: event.target.checked })} /></label>
                <div className="cb-actions">
                    <button type="button" onClick={close}>Отмена</button>
                    <button>Применить</button>
                </div>
            </form>}
            <div className="cb-text" role="textbox" aria-label={label} aria-multiline="true"
                ref={input} contentEditable="plaintext-only" aria-keyshortcuts="Meta+B Control+B Meta+I Control+I Meta+K Control+K"
                onPaste={event => {
                    event.preventDefault();
                    insertText(event.clipboardData.getData('text/plain').replace(/\r\n?/g, '\n'));
                }}
                onInput={event => { if (!event.nativeEvent.isComposing) change(); }}
                onCompositionEnd={() => change()}
                onClick={event => {
                    if (event.target.closest('a') && window.getSelection().isCollapsed) {
                        const next = selection(input.current);
                        const link = links.find(span => next && next.start >= span.start && next.start <= span.end);
                        if (link) {
                            setError('');
                            select(next);
                            setForm(link);
                        }
                    } else setForm(null);
                }}
                onKeyDown={event => {
                    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                        event.preventDefault();
                        const range = selection(input.current);
                        if (!range) return;
                        const row = lineAt(range.start);
                        if (!event.shiftKey && lists[row] && lists[row] !== 'break' && !lines[row].trim() && range.start === range.end) {
                            patch({ lists: lists.slice().fill('', row, row + 1) });
                        } else {
                            insertText('\n', event.shiftKey);
                        }
                        return;
                    }
                    const tool = tools.find(([, , key]) => key && event.code === 'Key' + key);
                    if (tool && (event.metaKey || event.ctrlKey)) {
                        event.preventDefault();
                        event.stopPropagation();
                        apply(tool[0]);
                    }
                }} />
        </div>
    </div>;
}
