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
import { useEventListener } from '@vueuse/core'
import { nextTick, onBeforeUnmount, onMounted, onUnmounted, shallowRef, useHost, useTemplateRef, watch, watchEffect } from 'vue'
import { usePageScrollToggle } from '@fluejs/noscroll/vue'
import { type Themed, themedDefaults } from '../../../common/component-props.ts'
import { useBodyHost, useCommonTheme } from '../../../common/useful.ts'

interface IProps extends Themed {
    id: string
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
useBodyHost();
const theme = useCommonTheme(props, true)
const mounted = shallowRef(false)
const visible = shallowRef(false)
const isPageScrollDisabled = shallowRef(false)
const host = useHost()
const dialog = useTemplateRef<HTMLElement>('dialog')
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
    isPageScrollDisabled.value = true
    emit('show', { id: props.id })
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
    emit('close-click', { id: props.id, reason: 'button' })
}

function afterLeave() {
    mounted.value = false
    isPageScrollDisabled.value = false
}

function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') hide()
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
        observer.observe(document.body, { childList: true, subtree: true })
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

function afterEnter() {
    const element = dialog.value
    const rendered = !!element && (element.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true })
        ?? element.getClientRects().length > 0)
    finishAutoShow?.(rendered && !document.hidden && visible.value && !!host?.isConnected
        && !host.closest('[inert]') && getComputedStyle(element!).pointerEvents !== 'none')
}

async function setupAutoShow(session: PopupSession) {
    cancelAutoShow()
    if (props.autoShow === undefined || !props.id || session.shown.includes(props.id) || visible.value || document.hidden) return
    const delay = Number(props.autoShow)
    if (!Number.isFinite(delay) || delay < 0) return
    const id = props.id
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
    if (!session || session.id !== observedSessionId || session.shown.includes(props.id)) cancelAutoShow()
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
watch([() => props.id, () => props.autoShow, () => props.sessionTimeout], () => {
    cancelAutoShow()
    void recordActivity(true)
})
watchEffect(onCleanup => {
    if (!visible.value) return
    document.addEventListener('keydown', onKeydown, true)
    onCleanup(() => document.removeEventListener('keydown', onKeydown, true))
})

onBeforeUnmount(() => {
    disposed = true
    ++opening
    cancelAutoShow()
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
	<div v-if="mounted" class="popup-backdroppo"></div>

	<div v-if="mounted" part="popup-body" class="popup-body" :class="{ dark: theme === 'dark', 'popup-body-text': variant === 'text' }" @click.self="hide()">
		<transition name="dialog-fade" @after-enter="afterEnter()" @after-leave="afterLeave()">
			<div
					ref="dialog"
					v-show="visible"
					class="popup-dialog"
					part="popup-dialog"
					role="dialog"
					aria-modal="true"
                    :aria-label="props.label"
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
</template>

<style lang="less">
@import '../../styling/figma-vars';

:host {
  box-sizing: border-box;
  font-size: 16px;
  font-family: 'Manrope', 'Manrope Fallback', sans-serif;

  @media (max-width: 993px) {
    font-size: 14px;
  }
}

.popup-overlay {
  position: fixed;
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 24px;
  overflow-y: auto;
  inset: 0;

  @media (max-width: 993px) {
    padding: 24px 16px;
  }
}

.popup-backdrop {
  position: fixed;
  inset: 0;
  z-index: -1;
  background: rgb(0 0 0 / 50%);
  animation: fadeInBackdrop 0.3s ease forwards;
  pointer-events: none;
}

@keyframes fadeInBackdrop {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}


.popup-dialog {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 486px;
  font-size: inherit;
  background: var(--popup-surface);
  color: var(--popup-text);
  border-radius: 16px;
}

.popup-visual {
  position: relative;
}

.popup-prime-button {
  &:hover {
    background-color: var(--popup-action-hover);
  }

  &:active {
    background-color: var(--popup-action-pressed);
  }
}

.popup-content {
  padding: 16px;
}

/* Кнопка закрытия */
.popup-close-text {
  position: absolute;
  bottom: calc(100% + 16px);
  right: 0;
  z-index: 5;
}

.popup-body.dark .popup-close-text {
  --bg: var(--popup-surface);
  --bg-hover: var(--popup-surface);
  --bg-focus: var(--popup-surface);
  --bg-active: var(--popup-surface);
  --color: var(--popup-text);
  --color-focus: var(--popup-text);
  --color-active: var(--popup-text);
  --border-color: var(--popup-surface);
}

.popup-close {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  background: var(--popup-surface);
  color: var(--popup-text);
  border: 1px solid var(--popup-border);
  border-radius: 8px;
  cursor: pointer;
  transition: border-color .16s ease, color .16s ease;
  &:hover {
    border-color: #66d1ff;
    color: #66d1ff;
  }
}

/* Анимация появления/исчезновения диалога */
.dialog-fade-enter-active,
.dialog-fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.dialog-fade-enter-from,
.dialog-fade-leave-to {
  transform: scale(0.95);
  opacity: 0;
}

.dialog-fade-enter-to,
.dialog-fade-leave-from {
  transform: scale(1);
  opacity: 1;
}


::slotted([slot="visual"]) {
	display: block;
	width: 100%;
	height: 262px;
	margin: 0;
	object-fit: cover;
	border-top-left-radius: 16px;
	border-top-right-radius: 16px;
}

::slotted([slot='erid']) {
  position: absolute;
  bottom: 8px;
  left: 50%;
  width: 100%;
  color: #FFF;
  font-size: 8px;
  text-align: center;
  transform: translateX(-50%);
}


::slotted([slot='headline']) {
  margin: 0;
  color: var(--popup-text);
  font-weight: 600;
  font-size: 28px;
  line-height: 32px;
  text-align: center;
}


::slotted([slot='subline']) {
  margin: 0;
  color: var(--popup-text);
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  text-align: center;
}



::slotted([slot='action']) {
  width: 100%;
  padding: 13px 56px;
  color: var(--popup-action-text);
  font-size: 16px;
  line-height: 22px;
  background: var(--popup-action-bg);
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: var(--popup-action-hover);
  }

  &:active {
    background: var(--popup-action-pressed);
  }
}



::slotted([slot='attention']) {
  font-size: 12px;
}


:host {
	position: relative;
}

.popup-body {
	--popup-surface: @color-base-light--light;
	--popup-text: @color-text-dark--light;
	--popup-border: @color-btn-border-disabled--light;
	--popup-action-bg: @color-btn-bg-default--light;
	--popup-action-hover: @color-btn-bg-hover--light;
	--popup-action-pressed: @color-btn-bg-pressed--light;
	--popup-action-text: @color-btn-text-light--light;
	&.dark {
		--popup-surface: @color-base-light--dark;
		--popup-text: @color-text-dark--dark;
		--popup-border: @color-btn-border-disabled--dark;
		--popup-action-bg: @color-btn-bg-default--dark;
		--popup-action-hover: @color-btn-bg-hover--dark;
		--popup-action-pressed: @color-btn-bg-pressed--dark;
		--popup-action-text: @color-btn-text-light--dark;
	}
	position: fixed;
	top: 0;
	left: 0;
	z-index: 1010;
	display: flex;
	align-items: start;
	justify-content: center;
	box-sizing: border-box;
	width: 100%;
	height: 100%;
	--popup-padding: 2rem;
	padding: var(--popup-padding);
	&.popup-body-text {
		padding-top: calc(var(--popup-padding) + 2rem);
	}
	overflow-y: scroll;

	@media (width <= 993px) {
		--popup-padding: 1rem;
	}
}

.popup-backdroppo {
	position: fixed;
	top: 0;
	left: 0;
	z-index: 1000;
	width: 100%;
	height: 100%;
	background-color: rgb(0 0 0 / 50%);
}

.popup-visual {
	position: relative;
}

.popup-content {
	display: flex;
	flex-direction: column;
	gap: 20px;
	align-items: center;
	justify-content: start;
}

::slotted(ul[slot='benefit']) {
	display: flex;
	flex-direction: column;
	gap: 10px;
	margin: 0;
	padding: 0;
}

</style>
