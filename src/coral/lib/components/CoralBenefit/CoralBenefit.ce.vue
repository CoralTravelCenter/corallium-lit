<script setup lang="ts">
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useCommonTheme, useSlottedContent } from '../../../../common/useful.ts';
interface Props extends Themed { variant?: 'light' | 'accent'; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults, variant: 'light' });
const theme = useCommonTheme(props);
const slotted = useSlottedContent();
</script>

<template>
    <div class="benefit" :class="[variant, { dark: theme === 'dark' }]" part="base">
        <div class="content" part="content">
            <div v-if="slotted.headline" class="headline" part="headline"><slot name="headline"></slot></div>
            <div class="text" part="text"><slot></slot></div>
        </div>
        <span v-if="slotted.icon" class="icon" part="icon" aria-hidden="true"><slot name="icon"></slot></span>
    </div>
</template>

<style lang="less" src="./CoralBenefit.less"></style>
