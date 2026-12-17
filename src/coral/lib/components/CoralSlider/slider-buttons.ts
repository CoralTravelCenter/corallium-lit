import type { CoralSlider } from './CoralSlider';
import { createDefaults } from '@lib/defaults';

type NavigationDirection = 'prev' | 'next';
interface ExternalButtonBinding {
    selector: string;
    disabledBySlider: boolean;
    element: HTMLElement;
    onClick: () => void;
}

export function connectButtons(props: CoralSlider, canScroll: (direction: NavigationDirection) => boolean) {
    const externalButtons = new Map<NavigationDirection, ExternalButtonBinding>();

    function releaseExternalButton(direction: NavigationDirection) {
        const binding = externalButtons.get(direction);
        if (!binding) return;
        binding.element.removeEventListener('click', binding.onClick);
        externalButtons.delete(direction);
    }

    const syncExternalDefaults = createDefaults();
    function syncExternalButtonState() {
        const previouslyEnabled = new Set([...externalButtons.values()].filter(binding => !binding.element.hasAttribute('disabled')));
        syncExternalDefaults.sync([...externalButtons].map(([direction, { element }]) => ({
            element,
            attributes: { disabled: canScroll(direction) ? null : '' }
        })));
        for (const binding of externalButtons.values()) {
            binding.disabledBySlider = binding.element.hasAttribute('disabled')
                && (binding.disabledBySlider || (previouslyEnabled.has(binding) && !binding.element.matches(binding.selector)));
        }
    }

    function syncExternalButtons() {
        const document = props.ownerDocument;
        const findButton = (direction: NavigationDirection) => {
            const selector = direction === 'prev' ? props.prevButton : props.nextButton;
            const binding = externalButtons.get(direction);
            // Our disabled state can temporarily exclude this button from its selector.
            if (binding?.disabledBySlider && binding.selector === selector && binding.element.isConnected
                && binding.element.ownerDocument === document && binding.element.hasAttribute('disabled')) return binding.element;
            if (!document || !selector?.trim()) return null;
            try {
                const element = document.querySelector(selector);
                return element instanceof HTMLElement && element.matches('coral-nav-button') ? element : null;
            } catch {
                return null;
            }
        };
        const prev = findButton('prev');
        const next = findButton('next');
        const targets: Record<NavigationDirection, HTMLElement | null> = {
            prev: prev === next ? null : prev,
            next: prev === next ? null : next
        };

        // Release both old bindings first, including when the two selectors swap.
        for (const direction of ['prev', 'next'] as const) {
            if (externalButtons.get(direction)?.element !== targets[direction]) releaseExternalButton(direction);
        }
        for (const direction of ['prev', 'next'] as const) {
            const element = targets[direction];
            if (!element) continue;
            const selector = (direction === 'prev' ? props.prevButton : props.nextButton)!;
            const existing = externalButtons.get(direction);
            if (existing) {
                existing.selector = selector;
                continue;
            }
            const onClick = () => {
                if (element.hasAttribute('disabled') || !canScroll(direction)) return;
                props[direction]();
            };
            externalButtons.set(direction, { element, onClick, selector, disabledBySlider: false });
            element.addEventListener('click', onClick);
        }
        syncExternalButtonState();
    }

    const selectors = [props.prevButton, props.nextButton];
    syncExternalButtons();
    const root = props.ownerDocument.documentElement;
    const activeSelectors = selectors.map(selector => selector?.trim()).filter(Boolean) as string[];

    // Arbitrary CSS selectors may depend on any ancestor or sibling attribute.
    const idsOnly = activeSelectors.every(selector => /^#[a-zA-Z_][\w-]*$/.test(selector));
    const containsButton = (node: Node) => node instanceof Element
        && (node.matches('coral-nav-button') || !!node.querySelector('coral-nav-button'));
    const observer = new MutationObserver(records => {
        if (!idsOnly || records.some(record => record.type === 'attributes'
            ? true
            : [...record.addedNodes, ...record.removedNodes].some(containsButton))) {
            syncExternalButtons();
        }
    });
    if (activeSelectors.length) observer.observe(root, {
        childList: true,
        subtree: true,
        attributes: true,
        ...(idsOnly ? { attributeFilter: ['id'] } : {})
    });

    return {
        update: syncExternalButtonState,
        disconnect() {
            observer.disconnect();
            releaseExternalButton('prev');
            releaseExternalButton('next');
            syncExternalDefaults.disconnect();
        }
    };
}
