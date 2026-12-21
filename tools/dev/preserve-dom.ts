// Reattach the original nodes after Next hydration to retain listeners and state.
export function preservePlayground(mount: (host: HTMLElement) => HTMLElement[]) {
    const page = location.pathname + location.search
    let roots: HTMLElement[] | undefined
    const restore = () => {
        if (location.pathname + location.search !== page) {
            observer.disconnect()
            return
        }
        const host = document.getElementById('monkey-app')
        if (!host) return
        if (!roots) {
            roots = mount(host)
            return
        }
        // Restore missing sections in order without remounting their siblings.
        let next: HTMLElement | null = null
        for (let i = roots.length - 1; i >= 0; i--) {
            const root = roots[i]
            if (root.parentElement !== host) host.insertBefore(root, next)
            next = root
        }
    }
    const observer = new MutationObserver(restore)
    observer.observe(document.documentElement, {subtree: true, childList: true})
    restore()
    return () => observer.disconnect()
}
