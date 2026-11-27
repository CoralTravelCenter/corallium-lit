<script lang="ts">
const popupSessionKey = 'coral-popup-session-v1'
interface PopupSession { id: string; lastActivity: number; shown: string[] }
function readPopupSession(): PopupSession | null {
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

// Vue custom elements retain their first exposed methods after reconnecting.
// Route those methods to the component instance currently mounted on the host.
const popupInstances = new WeakMap<HTMLElement, { show: () => Promise<void>; hide: () => void }>()
</script>

<script setup lang="ts">
import { useEventListener, useMutationObserver } from '@vueuse/core'
import { nextTick, onBeforeUnmount, onMounted, onUnmounted, shallowRef, useHost, useTemplateRef, watch } from 'vue'
import { usePageScrollToggle } from '@fluejs/noscroll/vue'
import { type Themed, themedDefaults } from '../../../../common/component-props.ts'
import { useCommonTheme } from '../../../../common/useful.ts'

// Native attributes belong to the custom element host, not either fragment root.
defineOptions({ inheritAttrs: false })

interface IProps extends Themed {
    autoShow?: string
    sessionTimeout?: string
    guardSelectors?: string
    label?: string
    variant?: 'default' | 'text'
}

const props = withDefaults(defineProps<IProps>(), {
    ...themedDefaults,
    sessionTimeout: '1800000',
    variant: 'default'
})
const theme = useCommonTheme(props, true)
const keyboardInput = shallowRef(false)
useEventListener(document, 'keydown', () => { keyboardInput.value = true }, { capture: true })
useEventListener(document, 'pointerdown', () => { keyboardInput.value = false }, { capture: true })
const mounted = shallowRef(false)
const visible = shallowRef(false)
const isPageScrollDisabled = shallowRef(false)
const host = useHost()
const popupId = () => host?.id ?? ''
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const panel = useTemplateRef<HTMLElement>('panel')
let disposed = false
let opening = 0
let autoShowController: AbortController | null = null
let finishAutoShow: ((shown: boolean) => void) | null = null
let observedSessionId: string | null = null
let lastActivityUpdate = 0

const emit = defineEmits<{
    show: [payload: { id: string }]
    'close-click': [payload: { id: string; reason: 'button' }]
}>()

function sessionTimeout() {
    const timeout = Number(props.sessionTimeout)
    return Number.isFinite(timeout) && timeout > 0 ? timeout : 1800000
}

function cancelAutoShow() {
    autoShowController?.abort()
    autoShowController = null
}

async function publicShow() {
    if (disposed || (host && !host.isConnected) || visible.value || mounted.value) return
    const request = ++opening
    mounted.value = true
    await nextTick()
    if (disposed || request !== opening || (host && !host.isConnected)) return
    visible.value = true
    await nextTick()
    if (disposed || request !== opening || !host?.isConnected) return
    dialog.value?.showModal()
    isPageScrollDisabled.value = true
    emit('show', { id: popupId() })
}

function hide() {
    ++opening
    finishAutoShow?.(false)
    if (!visible.value) {
        mounted.value = false
        return
    }
    visible.value = false
}

function onCloseClick() {
    hide()
    emit('close-click', { id: popupId(), reason: 'button' })
}

function afterLeave() {
    dialog.value?.close()
    mounted.value = false
    isPageScrollDisabled.value = false
}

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

function waitUntilGuardsGone(signal: AbortSignal): Promise<boolean> {
    const selectors = (props.guardSelectors ?? '').split(',').map(s => s.trim()).filter(Boolean)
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

function canAutoShow(signal: AbortSignal) {
    return !signal.aborted && !disposed && !document.hidden && !!host?.isConnected && !visible.value && !mounted.value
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
        void publicShow()
    })
}

async function afterEnter() {
    await nextTick()
    const element = panel.value
    const rendered = !!dialog.value?.open && !!element && (element.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true })
        ?? element.getClientRects().length > 0)
    finishAutoShow?.(rendered && !document.hidden && visible.value && !!host?.isConnected
        && !host.closest('[inert]') && getComputedStyle(element!).pointerEvents !== 'none')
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
        if (!await waitUntilGuardsGone(signal) || !await waitForDelay(delay, signal) || !canAutoShow(signal)) return
        await navigator.locks.request(popupSessionKey, { signal }, async () => {
            const current = readPopupSession()
            if (!current || current.id !== session.id || current.shown.includes(id) || !canAutoShow(signal)) return
            if (!await showAutomatically(signal)) return
            current.shown.push(id)
            current.lastActivity = Date.now()
            writePopupSession(current)
        })
    } catch (error) {
        if (!signal.aborted) console.error('CoralPopup auto-show failed', error)
    } finally {
        if (autoShowController === controller) autoShowController = null
    }
}

async function recordActivity(retry = false) {
    if (disposed || props.autoShow === undefined || document.hidden || !navigator.locks) return
    const now = Date.now()
    if (!retry && now - lastActivityUpdate < Math.min(1000, sessionTimeout() / 2)) return
    lastActivityUpdate = now
    let session: PopupSession | null
    try {
        session = await navigator.locks.request(popupSessionKey, () => {
            if (disposed || document.hidden) return null
            let session = readPopupSession()
            const now = Date.now()
            if (!session || now - session.lastActivity >= sessionTimeout()) {
                session = { id: crypto.randomUUID(), lastActivity: now, shown: [] }
            } else {
                session.lastActivity = now
            }
            return writePopupSession(session) ? session : null
        })
    } catch { return }
    if (!session || disposed) return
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

function show() {
    finishAutoShow?.(false)
    cancelAutoShow()
    return publicShow()
}

usePageScrollToggle(isPageScrollDisabled)
useEventListener(document, ['pointerdown', 'keydown', 'scroll'], onActivity, { capture: true, passive: true })
useEventListener(document, 'visibilitychange', onVisibilityChange)
useEventListener(window, 'focus', () => { void recordActivity() })
useEventListener(window, 'storage', onStorage)
onMounted(() => { void recordActivity(true) })
useMutationObserver(host, () => {
    cancelAutoShow()
    void recordActivity(true)
}, { attributes: true, attributeFilter: ['id'] })
watch([() => props.autoShow, () => props.sessionTimeout], () => {
    cancelAutoShow()
    void recordActivity(true)
})

onBeforeUnmount(() => {
    disposed = true
    ++opening
    cancelAutoShow()
    dialog.value?.close()
})
onUnmounted(() => {
    isPageScrollDisabled.value = false
    if (host && popupInstances.get(host) === instanceMethods) popupInstances.delete(host)
})

const instanceMethods = { show, hide }
if (host) popupInstances.set(host, instanceMethods)
defineExpose({
    show: () => host ? popupInstances.get(host)?.show() ?? Promise.resolve() : show(),
    hide: () => host ? popupInstances.get(host)?.hide() : hide(),
})
</script>

<template>
    <dialog v-if="mounted" ref="dialog" class="popup-modal" :aria-label="props.label" @cancel.prevent="hide()">
	<transition name="backdrop-fade" :css="!keyboardInput">
        <div v-if="mounted" v-show="visible" class="popup-backdroppo"></div>
    </transition>

	<div v-if="mounted" part="popup-body" class="popup-body" :class="{ dark: theme === 'dark', 'popup-body-text': variant === 'text' }" @click.self="hide()">
		<transition name="dialog-fade" :css="!keyboardInput" @after-enter="afterEnter()" @after-leave="afterLeave()">
			<div
                    ref="panel"
					v-show="visible"
					class="popup-dialog"
					part="popup-dialog"
			>
				<coral-button v-if="variant === 'text'" size="small" trait="pale" :theme="theme">
					<button class="popup-close-text" part="popup-close" type="button" @click="onCloseClick">Закрыть</button>
				</coral-button>
				<button
						v-else
						class="popup-close"
						part="popup-close"
						type="button"
						@click="onCloseClick"
						aria-label="Закрыть"
				>
					<svg width="14" height="14" viewBox="0 0 16 16" fill="none">
						<path d="M14.6666 1.3335L1.33331 14.6668" stroke="currentColor"/>
						<path d="M1.33329 1.3335L14.6666 14.6668" stroke="currentColor"/>
					</svg>
				</button>

				<div class="popup-visual">
					<slot name="visual" part="visual"/>
					<slot name="erid" part="erid"/>
				</div>


				<div class="popup-content" part="popup-content">
					<slot/>
					<slot name="headline"/>
					<slot name="subline"/>
					<slot name="benefit"/>
					<slot name="action"/>
					<slot name="attention"/>
				</div>
			</div>
		</transition>
	</div>
    </dialog>
</template>

<style lang="less" src="./styles/index.less"></style>
