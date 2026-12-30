import React, { useEffect, useRef, useState } from 'react';
import { STORY_ARGS_UPDATED } from 'storybook/internal/core-events';
import { useArgs, useChannel, useStorybookState } from 'storybook/manager-api';
import { Accordion, accordionDraft } from './builder/Accordion.jsx';
import { Icon } from './builder/Icon.jsx';
import { Card, Tag } from './builder/Content.jsx';
import { Actions } from './builder/Actions.jsx';
import { groupDraft, textDraft, iconDraft, buttonDraft, tagDraft, cardDraft } from './builder/model.js';
import { Button } from './builder/Button.jsx';
import { Markup } from './builder/Fields.jsx';
import { Visual } from './builder/Visual.jsx';
import { visualDraft } from './builder/visualModel.js';
import { navigationBuilder } from './builder/Navigation.jsx';
import './builder.css';

function GenericContact({ args, update }) {
    return <Markup wrapSection={args.wrapSection} update={update}>
        <small>Номера и подписи двух служб заданы в библиотеке Coral.</small>
    </Markup>;
}

function visualBuilder(tag) {
    return {
        Form: props => <Visual {...props} tag={tag} />,
        normalize: args => visualDraft(args, tag),
        storageKey: 'coral.builder.' + tag.slice(6) + '.v1',
    };
}

export const builders = {
    'coral-image--builder': visualBuilder('coral-image'),
    'coral-pictorial--builder': visualBuilder('coral-pictorial'),
    'coral-main-banner--builder': visualBuilder('coral-main-banner'),
    'coral-contact-generic--builder': {
        Form: GenericContact,
        normalize: args => ({ wrapSection: args.wrapSection !== false }),
        storageKey: 'coral.builder.contact-generic.v1',
    },
    'coral-button-group--builder': { Form: Actions, normalize: groupDraft, storageKey: 'coral.builder.button-group.v1' },
    'coral-intro--builder': { Form: Actions, normalize: args => textDraft(args, false), storageKey: 'coral.builder.intro.v1' },
    'coral-timer--builder': { Form: Actions, normalize: args => textDraft(args, true), storageKey: 'coral.builder.timer.v1' },
    'coral-accordion--builder': { Form: Accordion, normalize: accordionDraft, storageKey: 'coral.builder.accordion.v1' },
    'coral-icon--builder': { Form: Icon, normalize: iconDraft, storageKey: 'coral.builder.icon.v1' },
    'coral-tag--builder': { Form: Tag, normalize: tagDraft, storageKey: 'coral.builder.tag.v1' },
    'coral-feature--builder': { Form: Card, normalize: args => cardDraft(args, false), storageKey: 'coral.builder.feature.v1' },
    'coral-benefit--builder': { Form: Card, normalize: args => cardDraft(args, true), storageKey: 'coral.builder.benefit.v1' },
    'coral-button--builder': { Form: Button, normalize: buttonDraft, storageKey: 'coral.builder.button.v1' },
};

builders['coral-tabs--builder'] = navigationBuilder(true, builders);
builders['coral-page-nav--builder'] = navigationBuilder(false, builders);

export function Builder({ active }) {
    const { storyId } = useStorybookState();
    const config = builders[storyId];
    return active && config ? <Panel key={storyId} id={storyId} {...config} /> : null;
}

function Panel({ id, Form, normalize, storageKey, session }) {
    const [story, send, , defaults] = useArgs();
    const [draft, setDraft] = useState();
    const [warning, warn] = useState('');
    const [revision, reset] = useState(0);
    const pending = useRef(null);
    const initialized = useRef(false);
    const args = draft ?? (story && normalize(story));

    function update(changes) {
        const next = normalize({ ...args, ...changes });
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
            const next = normalize(confirmed);
            if (!next) return;
            setDraft(next);
            if (Object.keys(next).some(key => JSON.stringify(next[key]) !== JSON.stringify(confirmed[key]))) send(next);
        },
    });

    const ready = Boolean(args);
    useEffect(() => {
        if (!ready || initialized.current) return;
        initialized.current = true;
        try {
            const saved = JSON.parse((session ? sessionStorage : localStorage).getItem(storageKey));
            if (saved) {
                const restored = normalize(saved);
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
            (session ? sessionStorage : localStorage).setItem(storageKey, JSON.stringify(draft));
            warn('');
        } catch {
            warn('Не удалось сохранить черновик.');
        }
    }, [draft]);

    if (!ready) return null;
    return <div className="cb">
        {warning && <p role="status">{warning}</p>}
        <div className="cb-reset">
            <button onClick={() => { reset(revision + 1); update(defaults); }}>Сбросить</button>
        </div>
        <Form key={revision} args={args} update={update} />
    </div>;
}
