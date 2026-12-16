// Adapted from b2c-landing-vite. The playground owns a single root. Reattach
// that same element after Next hydration, retaining its listeners and state.
export function preservePlayground(mount: (host: HTMLElement) => HTMLElement) {
    const page = location.pathname + location.search
    let root: HTMLElement | undefined
    const restore = () => {
        if (location.pathname + location.search !== page) {
            observer.disconnect()
            return
        }
        if (root?.isConnected && root.parentElement?.id === 'monkey-app') return
        const host = document.getElementById('monkey-app')
        if (!host) return
        if (!root) root = mount(host)
        else host.append(root)
    }
    const observer = new MutationObserver(restore)
    observer.observe(document.documentElement, {subtree: true, childList: true})
    restore()
    return () => observer.disconnect()
}
