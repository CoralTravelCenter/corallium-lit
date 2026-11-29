<script setup lang="ts">
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { ref } from 'vue';
import { useCommonTheme } from '../../../../common/useful.ts';
const props = withDefaults(defineProps<Themed>(), { ...themedDefaults });
const theme = useCommonTheme(props);
const hasIcon = ref(false);

function updateIconPresence(event: Event) {
    const slot = event.currentTarget as HTMLSlotElement;
    hasIcon.value = slot.assignedElements().length > 0;
}
</script>

<template>
    <div class="feature" :class="{ dark: theme === 'dark' }" part="base">
        <span v-show="hasIcon" class="icon" part="icon" aria-hidden="true">
            <slot name="icon" @slotchange="updateIconPresence"></slot>
        </span>
        <span class="text" part="text"><slot></slot></span>
    </div>
</template>

<style lang="less" src="./CoralFeature.less"></style>
