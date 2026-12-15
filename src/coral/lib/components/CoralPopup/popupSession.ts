export const popupSessionKey = 'coral-popup-session-v1'
export interface PopupSession { id: string; lastActivity: number; shown: string[] }

export function readPopupSession(): PopupSession | null {
    try {
        const value = JSON.parse(localStorage.getItem(popupSessionKey) ?? 'null')
        return value && typeof value.id === 'string' && Number.isFinite(value.lastActivity)
            && Array.isArray(value.shown) && value.shown.every((id: unknown) => typeof id === 'string') ? value : null
    } catch { return null }
}
function writePopupSession(session: PopupSession): boolean {
    try {
        localStorage.setItem(popupSessionKey, JSON.stringify(session))
        return true
    } catch { return false }
}

export function sessionTimeout(value: string) {
    const timeout = Number(value)
    return Number.isFinite(timeout) && timeout > 0 ? timeout : 1800000
}

export function recordPopupActivity(getTimeout: () => number | null) {
    return navigator.locks.request(popupSessionKey, () => {
        const timeout = getTimeout()
        if (timeout === null) return null
        let session = readPopupSession()
        const now = Date.now()
        if (!session || now - session.lastActivity >= timeout) {
            session = { id: crypto.randomUUID(), lastActivity: now, shown: [] }
        } else {
            session.lastActivity = now
        }
        return writePopupSession(session) ? session : null
    })
}

export function showOncePerVisit(
    sessionId: string,
    id: string,
    signal: AbortSignal,
    show: () => Promise<boolean> | false
) {
    // Keep the lock through after-enter so another tab cannot show the same popup.
    return navigator.locks.request(popupSessionKey, { signal }, async () => {
        const current = readPopupSession()
        if (!current || current.id !== sessionId || current.shown.includes(id)) return
        if (!await show()) return
        current.shown.push(id)
        current.lastActivity = Date.now()
        writePopupSession(current)
    })
}
