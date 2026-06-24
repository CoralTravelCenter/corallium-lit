<script setup lang="ts">

defineProps({
    icon: String
});

</script>

<template>
<div class="coral-tag" part="base">
    <coral-icon v-if="icon" part="icon" :icon="icon" icon-size="24px" symbol-size="24px" back-color="transparent"></coral-icon>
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
    background: fade(white, 80%);
    color: @color-text-alt--light;
    border-radius: @border-radius-base;
}

coral-icon {
    color: inherit;
}

</style>
