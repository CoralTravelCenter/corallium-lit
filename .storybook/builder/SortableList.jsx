import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

export function SortableList({ items, change, create, title, noun, empty, editingId, onEdit, children }) {
    const [editing, edit] = useState(-1);
    const [target, setTarget] = useState(-1);
    const list = useRef();
    const drag = useRef(null);
    const previous = useRef();
    const order = useRef([]);
    const focus = useRef();
    useEffect(() => {
        if (!focus.current) return;
        const { index, selector } = focus.current;
        list.current?.children[index]?.querySelector(selector)?.focus();
        focus.current = null;
    }, [items]);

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
    }, [target, items]);

    function finishDrag(commit) {
        if (!drag.current) return;
        const { from } = drag.current;
        rememberPositions();
        drag.current = null;
        setTarget(-1);
        if (commit) move(from, target);
    }

    function insert(index, item) {
        const next = [...items];
        order.current = [];
        next.splice(index, 0, create(item));
        focus.current = { index, selector: 'input' };
        edit(index);
        change(next, next[index]);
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
        change(next);
    }
    return <>
        {!items.length && <small>{empty}</small>}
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
                const expanded = editingId === undefined ? editing === index : editingId === item.uid;
                return <article key={item.uid ?? keys[index]} data-target={drag.current?.from === index}>
                    <div className="cb-row">
                        <button className="cb-grip" draggable title="Перетащите или используйте стрелки ↑ и ↓"
                            aria-label={`Переместить ${noun} ${index + 1} стрелками вверх или вниз`}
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
                        <button aria-expanded={expanded} onClick={() => { edit(expanded ? -1 : index); onEdit?.(expanded ? null : item); }}>
                            <small>{position + 1}</small><span>{title(item)}</span>
                        </button>
                    </div>
                    <div className="cb-fold" inert={expanded ? undefined : ""}>
                        <div><div className="cb-fields">
                            {children(item, index, expanded)}
                            <footer>
                                <button onClick={() => insert(index + 1, item)}>Дублировать</button>
                                <button onClick={() => {
                                    order.current = [];
                                    edit(-1);
                                    change(items.filter((_, i) => i !== index), null);
                                }}>Удалить</button>
                            </footer>
                        </div></div>
                    </div>
                </article>;
            })}
        </div>
        <button className="cb-add" onClick={() => insert(items.length)}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.6" /></svg> Добавить {noun}</button>
    </>;
}
