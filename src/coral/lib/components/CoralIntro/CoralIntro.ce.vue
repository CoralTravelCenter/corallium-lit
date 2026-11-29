<script setup lang="ts">
import { computed } from "vue";
import { useCommonTheme } from "../../../../common/useful.ts";
import { color_text_dark__dark, color_text_dark__light } from "../../../styling/figma-vars";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    }
});
const theme = useCommonTheme(props);

const textColor = computed(() => theme.value === 'dark' ? color_text_dark__dark : color_text_dark__light);

</script>

<template>
<div class="coral-intro" part="root base" role="region" aria-label="Вводный блок">
    <slot name="heading" part="heading"></slot>
    <slot name="body" part="body"></slot>
    <slot name="actions" part="actions"></slot>
</div>
</template>

<style lang="less" src="./CoralIntro.less"></style>

<style lang="less">
:host {
    --coral-intro-text-color: v-bind(textColor);
}
</style>
