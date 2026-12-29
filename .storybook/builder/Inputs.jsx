import React, { useState } from 'react';
import { layoutBreakpoints, validLayoutKeys } from '../../src/common/types.ts';
import { validHref } from '../accordion.js';
import { Field, Select, Toggle } from './Fields.jsx';
import { imageUrl, validColor } from './model.js';

export function LinkField({ value, newTab, change, toggle }) {
    const invalid = !validHref(value);
    return <>
        <div>
            <Field label="Адрес ссылки" placeholder="https:// или /tours/" value={value}
                aria-invalid={invalid} change={change} />
            {invalid && <div role="alert">Укажите корректный адрес ссылки.</div>}
        </div>
        <Toggle label="В новой вкладке" checked={newTab} change={toggle} />
    </>;
}

export function ImageField({ src, alt, change }) {
    const [failed, setFailed] = useState('');
    const valid = imageUrl(src);
    return <>
        <div>
            <Field label="Адрес изображения" placeholder="https://" value={src}
                aria-invalid={!valid || failed === src} change={src => change({ src })} />
            {valid && <img className="cb-preview" key={src} src={src} alt={alt ?? ''}
                hidden={failed === src} referrerPolicy="no-referrer"
                onLoad={() => setFailed('')} onError={() => setFailed(src)} />}
            {!valid ? <div role="alert">Укажите адрес изображения.</div>
                : failed === src && <div role="alert">Не удалось загрузить изображение.</div>}
        </div>
        {alt !== undefined && <Field label="Альтернативный текст" value={alt} change={alt => change({ alt })} />}
    </>;
}

export function ColorField({ label, value, change }) {
    const invalid = Boolean(value && !validColor(value));
    const hex = /^#[\da-f]{3}$/i.test(value) ? value.replace(/[\da-f]/gi, '$&$&') : value;
    return <div>
        <div className="cb-color">
            <Field label={label} value={value} placeholder="По умолчанию" aria-invalid={invalid} change={change} />
            <input type="color" aria-label={'Выбрать цвет — ' + label}
                value={/^#[\da-f]{6}$/i.test(hex) ? hex : '#006a9b'} onChange={event => change(event.target.value)} />
        </div>
        {invalid && <div role="alert">Введите цвет, например #006A9B.</div>}
    </div>;
}

export function DateTimeField({ label, value, change }) {
    return <Field type="datetime-local" label={label} value={value} change={change} />;
}

export function ResponsiveField({ label, value, options, labels, change }) {
    const values = value.split(' / ');
    const [expanded, setExpanded] = useState(values.length > 1);
    const adaptive = expanded || values.length > 1;
    function set(index, next) {
        const updated = [...values];
        while (updated.length <= index) updated.push(updated.at(-1));
        updated[index] = next;
        change(updated.join(' / '));
    }
    return <>
        <div className="cb-responsive">
            <Toggle label={label + ' по ширине экрана'} checked={adaptive} change={checked => {
                setExpanded(checked);
                if (!checked) change(values[0]);
            }} />
            <small>Задайте размер отдельно для каждой ширины экрана.</small>
        </div>
        <div className={adaptive ? 'cb-sizes' : undefined}>
            {validLayoutKeys.slice(0, adaptive ? validLayoutKeys.length : 1).map((key, index) => {
                const min = layoutBreakpoints[key];
                const max = layoutBreakpoints[validLayoutKeys[index + 1]];
                const range = max ? (min ? min + '–' + (max - 1) : 'До ' + max) : 'От ' + min;
                return <Select key={key} label={adaptive ? range + ' px' : label} options={options} labels={labels}
                    value={values[index] ?? values.at(-1)} change={next => set(index, next)} />;
            })}
        </div>
    </>;
}
