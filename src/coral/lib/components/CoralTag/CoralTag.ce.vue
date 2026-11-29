<script setup lang="ts">

import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useCommonTheme } from '../../../../common/useful.ts';

interface Props extends Themed { icon?: string; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults });
const theme = useCommonTheme(props);

</script>

<template>
<div class="coral-tag" :class="{ dark: theme === 'dark' }" part="base">
    <coral-icon v-if="icon" part="icon" :theme="theme" :icon="icon" icon-size="24px" symbol-size="24px" fore-color="currentColor" back-color="transparent" aria-hidden="true"></coral-icon>
    <slot></slot>
</div>
</template>

<style lang="less" src="./CoralTag.less"></style>
