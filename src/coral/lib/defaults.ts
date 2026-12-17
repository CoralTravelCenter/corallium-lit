interface AttributeDefaults {
    element: Element;
    attributes: Record<string, string | null>;
}

// Defaults own only initially absent attributes. Any consumer mutation relinquishes ownership.
export function createDefaults(reflectedProperties: readonly string[] = []) {
    const owned = new Map<Element, Map<string, string>>();
    const external = new WeakMap<Element, Set<string>>();
    const observer = new MutationObserver(relinquish);

    function relinquish(records: MutationRecord[]) {
        for (const { target, attributeName } of records) {
            if (!attributeName) continue;
            const element = target as Element;
            let names = external.get(element);
            if (!names) external.set(element, names = new Set());
            names.add(attributeName);
            owned.get(element)?.delete(attributeName);
        }
    }

    function release(element: Element, name: string, value: string) {
        if (element.getAttribute(name) === value) element.removeAttribute(name);
    }

    function sync(defaults: AttributeDefaults[]) {
        // Process external writes queued in this task before making our own writes.
        relinquish(observer.takeRecords());
        observer.disconnect();
        const desired = new Map(defaults.map(({ element, attributes }) => [element, attributes]));
        for (const [element, attributes] of owned) {
            for (const [name, value] of attributes) {
                if (desired.get(element)?.[name] == null) {
                    release(element, name, value);
                    attributes.delete(name);
                }
            }
            if (!desired.has(element)) owned.delete(element);
        }
        for (const { element, attributes } of defaults) {
            let values = owned.get(element);
            if (!values) owned.set(element, values = new Map());
            for (const [name, value] of Object.entries(attributes)) {
                if (value === null || external.get(element)?.has(name)) continue;
                if (!values.has(name)) {
                    if (element.hasAttribute(name)) continue;
                    // Lit may not have reflected a property set before connection yet.
                    if (reflectedProperties.includes(name) && Reflect.get(element, name) != null) continue;
                }
                if (element.getAttribute(name) !== value) element.setAttribute(name, value);
                values.set(name, value);
            }
        }
        for (const { element, attributes } of defaults) {
            const names = Object.keys(attributes);
            if (names.length) observer.observe(element, { attributes: true, attributeFilter: names });
        }
    }

    function disconnect() {
        relinquish(observer.takeRecords());
        observer.disconnect();
        for (const [element, attributes] of owned) {
            for (const [name, value] of attributes) release(element, name, value);
        }
        owned.clear();
    }
    return { sync, disconnect };
}
