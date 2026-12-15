<script lang="ts">
// Vue custom elements retain their first exposed methods after reconnecting.
// Route those methods to the component instance currently mounted on the host.
const popupInstances = new WeakMap<HTMLElement, { show: () => Promise<void>; hide: () => void }>()
</script>

<script setup lang="ts">
import { useEventListener } from '@vueuse/core'
import { nextTick, onBeforeUnmount, onUnmounted, shallowRef, useHost, useTemplateRef } from 'vue'
import { usePageScrollToggle } from '@fluejs/noscroll/vue'
import { type Themed, themedDefaults } from '../../../../common/component-props.ts'
import { useCommonTheme } from '../../../../common/useful.ts'
import { usePopupAutoShow } from './usePopupAutoShow.ts'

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

const emit = defineEmits<{
    show: [payload: { id: string }]
    'close-click': [payload: { id: string; reason: 'button' }]
}>()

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
    autoShow.finish?.(false)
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

async function afterEnter() {
    await nextTick()
    const element = panel.value
    const rendered = !!dialog.value?.open && !!element && (element.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true })
        ?? element.getClientRects().length > 0)
    autoShow.finish?.(rendered && !document.hidden && visible.value && !!host?.isConnected
        && !host.closest('[inert]') && getComputedStyle(element!).pointerEvents !== 'none')
}

function show() {
    autoShow.finish?.(false)
    autoShow.cancel()
    return publicShow()
}

usePageScrollToggle(isPageScrollDisabled)
const autoShow = usePopupAutoShow(props, {
    host, visible, mounted,
    isDisposed: () => disposed,
    show: publicShow,
    hide
})

onBeforeUnmount(() => {
    disposed = true
    ++opening
    autoShow.cancel()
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
