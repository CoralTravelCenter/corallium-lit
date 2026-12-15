import { useEventListener, useMutationObserver } from '@vueuse/core'
import { computed, onMounted, watch, type Ref } from 'vue'
import {
    type PopupSession, popupSessionKey, readPopupSession, recordPopupActivity, sessionTimeout, showOncePerVisit
} from './popupSession.ts'

function waitForDelay(delay: number, signal: AbortSignal): Promise<boolean> {
    return new Promise(resolve => {
        if (signal.aborted) return resolve(false)
        const finish = (ready: boolean) => {
            clearTimeout(timer)
            signal.removeEventListener('abort', cancel)
            resolve(ready)
        }
        const cancel = () => finish(false)
        const timer = window.setTimeout(() => finish(true), delay)
        signal.addEventListener('abort', cancel, { once: true })
    })
}

function waitUntilGuardsGone(signal: AbortSignal, guardSelectors?: string): Promise<boolean> {
    const selectors = (guardSelectors ?? '').split(',').map(s => s.trim()).filter(Boolean)
    return new Promise(resolve => {
        let observer: MutationObserver | null = null
        const finish = (ready: boolean) => {
            observer?.disconnect()
            signal.removeEventListener('abort', cancel)
            resolve(ready)
        }
        const cancel = () => finish(false)
        const check = () => {
            try {
                if (selectors.every(selector => !document.querySelector(selector))) finish(true)
            } catch {
                finish(false)
            }
        }
        if (signal.aborted) return resolve(false)
        observer = new MutationObserver(check)
        observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true })
        signal.addEventListener('abort', cancel, { once: true })
        check()
    })
}

interface AutoShowProps {
    autoShow?: string
    guardSelectors?: string
    sessionTimeout: string
}

interface PopupDialog {
    host: HTMLElement | null
    visible: Readonly<Ref<boolean>>
    mounted: Readonly<Ref<boolean>>
    isDisposed: () => boolean
    show: () => Promise<void>
    hide: () => void
}

export function usePopupAutoShow(props: AutoShowProps, dialog: PopupDialog) {
    const { host, visible, mounted, isDisposed, show, hide } = dialog
    const popupId = () => host?.id ?? ''
    let autoShowController: AbortController | null = null
    let finishAutoShow: ((shown: boolean) => void) | null = null
    let observedSessionId: string | null = null
    let lastActivityUpdate = 0

    function cancelAutoShow() {
        autoShowController?.abort()
        autoShowController = null
    }

    function canAutoShow(signal: AbortSignal) {
        return !signal.aborted && !isDisposed() && !document.hidden && !!host?.isConnected && !visible.value && !mounted.value
    }

    function showAutomatically(signal: AbortSignal): Promise<boolean> {
        return new Promise(resolve => {
            const finish = (shown: boolean) => {
                signal.removeEventListener('abort', cancel)
                finishAutoShow = null
                resolve(shown)
            }
            const cancel = () => {
                finish(false)
                hide()
            }
            finishAutoShow = finish
            signal.addEventListener('abort', cancel, { once: true })
            void show()
        })
    }

    async function setupAutoShow(session: PopupSession) {
        cancelAutoShow()
        if (props.autoShow === undefined || !popupId() || session.shown.includes(popupId()) || visible.value || document.hidden) return
        const delay = Number(props.autoShow)
        if (!Number.isFinite(delay) || delay < 0) return
        const id = popupId()
        const controller = new AbortController()
        autoShowController = controller
        const { signal } = controller
        try {
            if (!await waitUntilGuardsGone(signal, props.guardSelectors) || !await waitForDelay(delay, signal) || !canAutoShow(signal)) return
            await showOncePerVisit(session.id, id, signal, () => canAutoShow(signal) && showAutomatically(signal))
        } catch (error) {
            if (!signal.aborted) console.error('CoralPopup auto-show failed', error)
        } finally {
            if (autoShowController === controller) autoShowController = null
        }
    }

    async function recordActivity(retry = false) {
        if (isDisposed() || props.autoShow === undefined || document.hidden || !navigator.locks) return
        const now = Date.now()
        if (!retry && now - lastActivityUpdate < Math.min(1000, sessionTimeout(props.sessionTimeout) / 2)) return
        lastActivityUpdate = now
        let session: PopupSession | null
        try {
            session = await recordPopupActivity(() => isDisposed() || document.hidden ? null : sessionTimeout(props.sessionTimeout))
        } catch { return }
        if (!session || isDisposed()) return
        if (session.id !== observedSessionId || retry) {
            observedSessionId = session.id
            void setupAutoShow(session)
        }
    }

    function onActivity() { void recordActivity() }
    function onVisibilityChange() {
        if (document.hidden) cancelAutoShow()
        else void recordActivity(true)
    }
    function onStorage(event: StorageEvent) {
        if (event.key !== popupSessionKey) return
        const session = readPopupSession()
        if (!session || session.id !== observedSessionId || session.shown.includes(popupId())) cancelAutoShow()
    }

    const activityDocument = computed(() => props.autoShow === undefined ? null : document)
    const activityWindow = computed(() => props.autoShow === undefined ? null : window)
    useEventListener(activityDocument, ['pointerdown', 'keydown', 'scroll'], onActivity, { capture: true, passive: true })
    useEventListener(activityDocument, 'visibilitychange', onVisibilityChange)
    useEventListener(activityWindow, 'focus', onActivity)
    useEventListener(activityWindow, 'storage', onStorage)
    onMounted(() => { void recordActivity(true) })
    useMutationObserver(host, () => {
        cancelAutoShow()
        void recordActivity(true)
    }, { attributes: true, attributeFilter: ['id'] })
    watch([() => props.autoShow, () => props.sessionTimeout], () => {
        cancelAutoShow()
        void recordActivity(true)
    })

    return {
        cancel: cancelAutoShow,
        get finish() { return finishAutoShow }
    }
}
