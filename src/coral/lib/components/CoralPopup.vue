<script lang="ts">
// Vue custom elements retain their first exposed methods after reconnecting.
// Route those methods to the component instance currently mounted on the host.
const popupInstances = new WeakMap<HTMLElement, { show: () => Promise<void>; hide: () => void }>()
</script>

<script setup lang="ts">
import {type RemovableRef, useStorage} from '@vueuse/core'
import {onBeforeUnmount, onMounted, onUnmounted, shallowRef, useHost, watchEffect} from 'vue'

import {usePageScrollToggle} from '@fluejs/noscroll/vue'
import { nextTick, type ShallowRef } from 'vue'
interface IProps { id: string; autoShow?: string; guardSelectors?: string; label?: string }
interface ICtx { visible: ShallowRef<boolean>; mounted: ShallowRef<boolean> }
interface AutoshowArgs { autoShowAttr?: string; autoDelay: false | number; wasAutoShown: { value: boolean } }
type IGuards = string[]
function parseGuardSelectors(raw?: string): string[] {
    if (!raw) return []

    return raw
        .split(',')
        .map(s => s.trim())
        .filter(Boolean)
}

function resolveAutoShow(v?: string): false | number {
    if (v === undefined) return false
    if (v === '') return 0
    return Number(v)
}

function waitUntilElementsGone(config: {
    required?: string[];
    floating?: string[];
}, signal: AbortSignal): Promise<boolean> {
    const requiredSelectors = config.required ?? [];
    const floatingSelectors = config.floating ?? [];

    const hasAny = (selectors: string[]) =>
        selectors.some(sel => document.querySelector(sel));

    const allGone = (selectors: string[]) =>
        selectors.every(sel => !document.querySelector(sel));

    return new Promise<boolean>((resolve) => {
        let observer: MutationObserver | null = null;

        const finish = (ready: boolean) => {
            observer?.disconnect();
            signal.removeEventListener('abort', cancel);
            resolve(ready);
        };
        const cancel = () => finish(false);

        if (signal.aborted) {
            resolve(false);
            return;
        }

        const tryFinish = () => {
            if (!allGone(requiredSelectors)) return;
            if (!allGone(floatingSelectors)) return;
            finish(true);
        };

        const anyRequiredNow = hasAny(requiredSelectors);

        // required не появились — считаем, что их нет
        if (requiredSelectors.length > 0 && !anyRequiredNow) {
            resolve(true);
            return;
        }

        // всё уже исчезло
        if (allGone(requiredSelectors) && allGone(floatingSelectors)) {
            resolve(true);
            return;
        }

        observer = new MutationObserver(tryFinish);
        observer.observe(document.body, {
            childList: true,
            subtree: true,
        });
        signal.addEventListener('abort', cancel, { once: true });
    });
}

async function publicShow(ctx: ICtx, isPageScrollDisabled: ShallowRef<boolean>) {
    if (disposed || (host && !host.isConnected) || ctx.visible.value) return
    ctx.mounted.value = true
    await nextTick()
    if (disposed || (host && !host.isConnected)) return
    ctx.visible.value = true
    isPageScrollDisabled.value = true
    emit('show', { id })
}

const {id, autoShow, guardSelectors, label} = defineProps<IProps>()

const mounted = shallowRef(false)
const visible = shallowRef(false)
const isPageScrollDisabled = shallowRef(false)
const host = useHost()
const autoShowController = new AbortController()
let disposed = false

const emit = defineEmits<{
    show: [payload: { id: string }]
	'close-click': [
		payload: {
			id: string
			reason: 'button'
		}
	]
}>()

let autoDelayTimer: number | null = null
let wasAutoShown: RemovableRef<boolean> | null = null

function clearAutoTimer() {
	if (autoDelayTimer !== null) {
		clearTimeout(autoDelayTimer)
		autoDelayTimer = null
	}
}

function onCloseClick() {
	hide()

	emit('close-click', {
		id,
		reason: 'button',
	})
}

function hide() {
	if (!visible.value) return
	visible.value = false
}

function afterLeave() {
	mounted.value = false
	isPageScrollDisabled.value = false
	clearAutoTimer()
}

function onKeydown(e: KeyboardEvent) {
	if (e.key === 'Escape') hide()
}

function runAutoShow(args: AutoshowArgs) {
	const {autoShowAttr, autoDelay, wasAutoShown} = args

	if (autoShowAttr === undefined) return
	if (autoDelay === false) return
	if (wasAutoShown.value) return

	wasAutoShown.value = true

	const ctx: ICtx = {visible, mounted}
	const doShow = () => publicShow(ctx, isPageScrollDisabled)

	if (autoDelay === 0) doShow()
	else autoDelayTimer = window.setTimeout(doShow, autoDelay)
}

async function setupAutoShow() {
	clearAutoTimer()

	if (autoShow === undefined) return

	const autoDelay = resolveAutoShow(autoShow)
	wasAutoShown = useStorage<boolean>(`coral-popup-auto-shown-${id}`, false)

	const guards: IGuards = parseGuardSelectors(guardSelectors)
    const ready = await waitUntilElementsGone({floating: guards}, autoShowController.signal)
    if (!ready || disposed || !wasAutoShown) return

	runAutoShow({
		autoShowAttr: autoShow,
		autoDelay,
		wasAutoShown,
	})
}

function show() {
	const ctx = {visible, mounted}
	return publicShow(ctx, isPageScrollDisabled)
}

usePageScrollToggle(isPageScrollDisabled)

onMounted(() => setupAutoShow())

watchEffect(onCleanup => {
	if (!visible.value) return
	document.addEventListener('keydown', onKeydown, true)
	onCleanup(() => {
		document.removeEventListener('keydown', onKeydown, true)
	})
})

onBeforeUnmount(() => {
    disposed = true
    autoShowController.abort()
    clearAutoTimer()
})

onUnmounted(() => {
	isPageScrollDisabled.value = false
	wasAutoShown = null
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

	<div v-if="mounted" part="popup-body" class="popup-body" @click.self="hide()">
		<transition name="dialog-fade" @after-leave="afterLeave()">
			<div
					v-show="visible"
					class="popup-dialog"
					part="popup-dialog"
					role="dialog"
					aria-modal="true"
                    :aria-label="label"
			>
				<button
						class="popup-close"
						part="popup-close"
						type="button"
						@click="onCloseClick"
						aria-label="Закрыть"
				>
					<svg width="14" height="14" viewBox="0 0 16 16" fill="none">
						<path d="M14.6666 1.3335L1.33331 14.6668" stroke="#535353"/>
						<path d="M1.33329 1.3335L14.6666 14.6668" stroke="#535353"/>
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
					<ul class="popup-benefits">
						<slot name="benefit"/>
					</ul>
					<slot name="action"/>
					<slot name="attention"/>
				</div>
			</div>
		</transition>
	</div>
</template>

<style lang="less">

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
  background: #fff;
  border-radius: 16px;
}

.popup-visual {
  position: relative;
}

.popup-prime-button {
  &:hover {
    background-color: #077dad;
  }

  &:active {
    background-color: #0063b3;
  }
}

.popup-content {
  padding: 16px;
}

/* Кнопка закрытия */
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
  background: #FFF;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  cursor: pointer;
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
  color: #000;
  font-weight: 600;
  font-size: 28px;
  line-height: 32px;
  text-align: center;
}


::slotted([slot='subline']) {
  margin: 0;
  color: #000;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  text-align: center;
}



::slotted([slot='action']) {
  width: 100%;
  padding: 13px 56px;
  color: #FFF;
  font-size: 16px;
  line-height: 22px;
  background: #0092D0;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: #0092D0;
  }

  &:active {
    background: #33c2ff;
  }
}



::slotted([slot='attention']) {
  font-size: 12px;
}


:host {
	position: relative;
}

.popup-body {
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
	padding: 2rem;
	overflow-y: scroll;

	@media (width <= 993px) {
		padding: 1rem;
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

.popup-benefits {
	display: flex;
	flex-direction: column;
	gap: 10px;
	margin: 0;
	padding: 0;
}

</style>
