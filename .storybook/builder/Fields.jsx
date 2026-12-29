import React, { useEffect, useRef, useState } from 'react';

export function Field({ label, value, change, ...props }) {
    const ref = useRef();
    // Не возвращаем каретку назад при асинхронном подтверждении Args.
    useEffect(() => {
        if (document.activeElement !== ref.current) ref.current.value = value ?? '';
    }, [value]);
    return <label>{label}<input ref={ref} defaultValue={value} {...props}
        onChange={event => change(event.target.value)} /></label>;
}

export function Toggle({ label, checked, change }) {
    return <label className="cb-toggle">{label}<input type="checkbox" role="switch"
        checked={checked} onChange={event => change(event.target.checked)} /></label>;
}

export function Section({ title, count, reset, children }) {
    const [open, setOpen] = useState(true);
    return <section>
        <header>
            <button aria-expanded={open} onClick={() => setOpen(!open)}>
                {title}{count != null && <small>{count}</small>}
            </button>
            {reset && <button onClick={reset}>Сбросить</button>}
        </header>
        <div className="cb-fold" inert={open ? undefined : ""}>
            <div><div className="cb-body">{children}</div></div>
        </div>
    </section>;
}

export function Select({ label, value, options, change, labels = {} }) {
    return <label>{label}<select value={value} onChange={event => change(event.target.value)}>
        {options.map(option => <option key={option} value={option}>{labels[option] ?? option}</option>)}
    </select></label>;
}

export function Markup({ children, wrapSection, update }) {
    return <Section title="HTML-разметка">
        {children}
        <Toggle label="Оборачивать в секцию" checked={wrapSection} change={wrapSection => update({ wrapSection })} />
    </Section>;
}
