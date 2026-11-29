<script setup lang="ts">
import { computed } from "vue";
import { useCommonTheme } from "../../../../common/useful.ts";
import { color_text_dark__dark, color_text_dark__light } from "../../../styling/figma-vars";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    },
});

const theme = useCommonTheme(props);

const textColor = computed(() => theme.value === 'dark' ? color_text_dark__dark : color_text_dark__light);

</script>

<template>
    <div class="list-container" part="base container">
        <slot name="heading"></slot>
        <div class="coral-contact-list" part="list">
            <slot></slot>
        </div>
    </div>
</template>

<style lang="less" src="./CoralContactList.less"></style>

<style lang="less">
:host {
    --coral-contact-list-text-color: v-bind(textColor);
}
</style>
