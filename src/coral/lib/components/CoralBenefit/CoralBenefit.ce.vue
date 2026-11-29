<script setup lang="ts">
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { ref } from 'vue';
import { useCommonTheme } from '../../../../common/useful.ts';
interface Props extends Themed { variant?: 'light' | 'accent'; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults, variant: 'light' });
const theme = useCommonTheme(props);
const hasHeadline = ref(false);
const hasIcon = ref(false);

function hasAssignedElements(event: Event) {
    return (event.currentTarget as HTMLSlotElement).assignedElements().length > 0;
}
</script>

<template>
    <div class="benefit" :class="{ accent: variant === 'accent', dark: theme === 'dark' }" part="base">
        <div class="content" part="content">
            <div v-show="hasHeadline" class="headline" part="headline">
                <slot name="headline" @slotchange="hasHeadline = hasAssignedElements($event)"></slot>
            </div>
            <div class="text" part="text"><slot></slot></div>
        </div>
        <span v-show="hasIcon" class="icon" part="icon" aria-hidden="true">
            <slot name="icon" @slotchange="hasIcon = hasAssignedElements($event)"></slot>
        </span>
    </div>
</template>

<style lang="less" src="./CoralBenefit.less"></style>
