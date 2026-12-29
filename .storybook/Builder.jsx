import React, { useEffect, useRef, useState } from 'react';
import { STORY_ARGS_UPDATED } from 'storybook/internal/core-events';
import { useArgs, useArgTypes, useChannel, useStorybookState } from 'storybook/manager-api';
import { Accordion, accordionDraft } from './builder/Accordion.jsx';
import { Button, buttonDraft } from './builder/Button.jsx';
import './builder.css';

export const builders = {
    'coral-accordion--builder': { Form: Accordion, normalize: accordionDraft, storageKey: 'coral.builder.accordion.v1' },
    'coral-button--builder': { Form: Button, normalize: buttonDraft, storageKey: 'coral.builder.button.v1' },
};

export function Builder({ active }) {
    const { storyId } = useStorybookState();
    const config = builders[storyId];
    return active && config ? <Panel key={storyId} id={storyId} {...config} /> : null;
}

function Panel({ id, Form, normalize, storageKey }) {
    const [story, send, , defaults] = useArgs();
    const types = useArgTypes();
    const [draft, setDraft] = useState();
    const [warning, warn] = useState('');
    const [revision, reset] = useState(0);
    const pending = useRef(null);
    const initialized = useRef(false);
    const args = draft ?? story;

    function update(changes) {
        const next = normalize({ ...args, ...changes }, types);
        if (!next) return;
        pending.current = next;
        setDraft(next);
        send(next);
    }

    // Ждём подтверждения всего черновика, включая быстрые изменения соседних полей.
    useChannel({
        [STORY_ARGS_UPDATED]: ({ storyId, args: confirmed }) => {
            if (storyId !== id || !initialized.current) return;
            if (pending.current && !Object.entries(pending.current).every(([key, value]) =>
                JSON.stringify(confirmed[key]) === JSON.stringify(value))) return;
            pending.current = null;
            const next = normalize(confirmed, types);
            if (!next) return;
            setDraft(next);
            if (Object.keys(next).some(key => JSON.stringify(next[key]) !== JSON.stringify(confirmed[key]))) send(next);
        },
    });

    const ready = Boolean(story && normalize(story, types));
    useEffect(() => {
        if (!ready || initialized.current) return;
        initialized.current = true;
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey));
            if (saved) {
                const restored = normalize(saved, types);
                if (restored) update(restored);
                else warn('Не удалось восстановить черновик.');
            }
        } catch {
            warn('Не удалось прочитать черновик.');
        }
    }, [ready]);

    useEffect(() => {
        if (!draft) return;
        try {
            localStorage.setItem(storageKey, JSON.stringify(draft));
            warn('');
        } catch {
            warn('Не удалось сохранить черновик.');
        }
    }, [draft]);

    if (!ready) return null;
    return <div className="cb">
        {warning && <p role="status">{warning}</p>}
        <Form key={revision} args={args} types={types} update={update}
            reset={() => { reset(revision + 1); update(defaults); }} />
    </div>;
}
