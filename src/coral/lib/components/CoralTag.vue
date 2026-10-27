<script setup lang="ts">

import { type Themed, themedDefaults } from '../../../common/component-props.ts';
import { useCommonTheme } from '../../../common/useful.ts';

interface Props extends Themed { icon?: string; }
const props = withDefaults(defineProps<Props>(), { ...themedDefaults });
const theme = useCommonTheme(props);

</script>

<template>
<div class="coral-tag" :class="{ dark: theme === 'dark' }" part="base">
    <coral-icon v-if="icon" part="icon" :theme="theme" :icon="icon" icon-size="24px" symbol-size="24px" fore-color="currentColor" back-color="transparent"></coral-icon>
    <slot></slot>
</div>
</template>

<style lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";
@import "../../styling/typography";

.coral-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    .responsive-container-prop(font-size, 12px, 16px, 16px, 16px, 16px);
    padding: 0 16px 0 8px;
    height: 2.5em;
    background: fade(@color-base-light--light, 80%);
    color: @color-text-alt--light;
    border-radius: @border-radius-base;
    &.dark {
        background: fade(@color-base-light--dark, 80%);
        color: @color-text-alt--dark;
    }
}

coral-icon {
    color: inherit;
}

</style>
