<script setup lang="ts">
import {computed, onBeforeUnmount, onMounted, ref, useHost, watch, watchEffect} from 'vue';
import {type Themed, themedDefaults} from '../../../../common/component-props.ts';
import {useCommonTheme} from '../../../../common/useful.ts';

interface Props extends Themed {
	label?: string;
	topOffset?: number;
}

const props = withDefaults(defineProps<Props>(), {
	...themedDefaults,
	label: 'Разделы страницы',
	topOffset: 0
});

const theme = useCommonTheme(props);
const host = useHost();
const isFixed = ref(false);

const offsetCss = computed(() => `${Number.isFinite(Number(props.topOffset)) ? Math.max(0, Number(props.topOffset)) : 0}px`);
const offsetProperty = '--coral-page-nav-top-offset';

watchEffect(() => host?.style.setProperty(offsetProperty, offsetCss.value));

let stickyObserver: IntersectionObserver | undefined;

function initStickyObserver() {
	if (!host) return;

	const topMargin = parseFloat(offsetCss.value);

	stickyObserver = new IntersectionObserver(
			([entry]) => {
				isFixed.value = entry.boundingClientRect.top <= topMargin && !entry.isIntersecting;
			},
			{
				rootMargin: `-${topMargin}px 0px 0px 0px`,
				threshold: [0, 1.0]
			}
	);

	stickyObserver.observe(host);
}

onMounted(() => {
	initStickyObserver();

	if (host) {
		const rect = host.getBoundingClientRect();
		if (rect.height > 0) {
			document.documentElement.style.scrollPaddingTop = `${rect.height}px`;
		}
	}
});

onBeforeUnmount(() => {
	stickyObserver?.disconnect();
	document.documentElement.style.scrollPaddingTop = '';
});

watch(() => props.topOffset, () => {
	stickyObserver?.disconnect();
	initStickyObserver();
});
</script>

<template>
	<nav
			:aria-label="label"
			role="navigation"
			:class="[
      'page-nav',
      {
        'dark': theme === 'dark',
        'is-fixed': isFixed,
        'layout-container-limit': isFixed,
        'center': isFixed
      }
    ]"
	>
		<slot/>
	</nav>
</template>


<style lang="less" src="./CoralPageNav.less"></style>
