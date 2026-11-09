<script setup lang="ts">
import {onMounted, onUnmounted, ref, useHost, watch} from 'vue';
import {type Themed, themedDefaults} from '../../../../common/component-props.ts';
import {useCommonTheme} from '../../../../common/useful.ts';

defineOptions({inheritAttrs: false});

interface Props extends Themed {
	name?: string; // Имя группы аккордеонов
	mode?: 'multi' | 'single'; // Режим работы: несколько открытых или строго один
}

const props = withDefaults(defineProps<Props>(), {
	...themedDefaults,
	mode: 'multi' // По умолчанию ведем себя как стандартный тег <details>
});

const emit = defineEmits<{ toggle: [state: { open: boolean }] }>();
const theme = useCommonTheme(props);
const host = useHost();
const details = ref<HTMLDetailsElement>();
let observer: MutationObserver | undefined;
let lastEmitted = false;

// Переключает состояние текущего аккордеона
function synchronize(open: boolean) {
	if (!host || !details.value) return;
	if (details.value.open !== open) details.value.open = open;
	if (host.hasAttribute('open') !== open) host.toggleAttribute('open', open);

	// Если мы в режиме single и этот аккордеон открылся — закрываем соседей по группе
	if (open && props.mode === 'single' && props.name) {
		closeSiblingsInGroup();
	}
}

// Ищет на странице другие аккордеоны с таким же name внутри того же корневого документа/shadow-root и закрывает их
function closeSiblingsInGroup() {
	if (!host || !props.name) return;

	const root = host.getRootNode() as Document | ShadowRoot;
	// Находим все кастомные элементы coral-accordion в текущей области видимости
	const allAccordions = Array.from(root.querySelectorAll('coral-accordion')) as HTMLElement[];

	allAccordions.forEach(sibling => {
		if (sibling !== host && sibling.getAttribute('name') === props.name) {
			// Снимаем атрибут open, MutationObserver внутри соседа сам синхронизирует состояние
			if (sibling.hasAttribute('open')) {
				sibling.removeAttribute('open');
			}
		}
	});
}

function onToggle() {
	const open = Boolean(details.value?.open);
	synchronize(open);
	if (open !== lastEmitted) {
		lastEmitted = open;
		emit('toggle', {open});
	}
}

// Если на лету поменяли имя группы или режим, и мы открыты — проверяем соседей
watch([() => props.name, () => props.mode], () => {
	if (host?.hasAttribute('open') && props.mode === 'single') {
		closeSiblingsInGroup();
	}
});

onMounted(() => {
	if (!host || !details.value) return;

	lastEmitted = host.hasAttribute('open');
	synchronize(lastEmitted);

	// Отслеживаем программное изменение атрибута [open] извне
	observer = new MutationObserver(records => {
		const latest = records[records.length - 1];
		if (latest) {
			const isOpen = latest.target === host ? host.hasAttribute('open') : Boolean(details.value?.open);
			synchronize(isOpen);
		}
	});

	observer.observe(host, {attributes: true, attributeFilter: ['open']});
	observer.observe(details.value, {attributes: true, attributeFilter: ['open']});
});

onUnmounted(() => {
	observer?.disconnect();
});
</script>

<template>
	<details ref="details" class="accordion" :class="{ dark: theme === 'dark' }" part="base" @toggle="onToggle">
		<summary part="summary">
			<span class="label"><slot name="summary"></slot></span>
			<span class="icon" part="icon" aria-hidden="true">
        <slot name="icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="m6 9 6 6 6-6" stroke="currentColor"
									stroke-width="2" stroke-linecap="round"
									stroke-linejoin="round"/>
          </svg>
        </slot>
      </span>
		</summary>
		<div class="content" part="content">
			<slot></slot>
		</div>
	</details>
</template>

<style lang="less" src="./CoralAccordion.less"></style>
