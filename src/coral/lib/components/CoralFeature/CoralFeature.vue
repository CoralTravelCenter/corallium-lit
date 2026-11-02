<script setup lang="ts">
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useCommonTheme, useSlottedContent } from '../../../../common/useful.ts';
const props = withDefaults(defineProps<Themed>(), { ...themedDefaults });
const theme = useCommonTheme(props);
const slotted = useSlottedContent();
</script>

<template>
    <div class="feature" :class="{ dark: theme === 'dark' }" part="base">
        <span v-if="slotted.icon" class="icon" part="icon" aria-hidden="true"><slot name="icon"></slot></span>
        <span class="text" part="text"><slot></slot></span>
    </div>
</template>

<style lang="less" src="./CoralFeature.less"></style>
