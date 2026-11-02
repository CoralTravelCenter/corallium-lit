interface Member {
    host: HTMLElement;
    close: () => void;
}

const roots = new WeakMap<Node, Map<string, Set<Member>>>();

// The custom element reports reconnects too: Vue preserves its instance on DOM moves.
export const accordionConnections = new WeakMap<HTMLElement, (connected: boolean) => void>();

export function joinAccordionGroup(host: HTMLElement, name: string, close: () => void) {
    const root = host.getRootNode();
    let groups = roots.get(root);
    if (!groups) roots.set(root, groups = new Map());
    let members = groups.get(name);
    if (!members) groups.set(name, members = new Set());
    const member = { host, close };
    members.add(member);

    return {
        claim() {
            for (const other of members) {
                if (other !== member && other.host.isConnected && other.host.getRootNode() === root) other.close();
            }
        },
        leave() {
            members.delete(member);
            if (!members.size) groups.delete(name);
            if (!groups.size) roots.delete(root);
        }
    };
}
