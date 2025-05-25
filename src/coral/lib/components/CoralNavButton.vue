<script setup lang="ts">
import { useCommonTheme } from "../../../common/useful.ts";

const props = defineProps({
    theme: {
        type: String,
        default: 'inherit'
    },
    icon: String,
    shape: String,
    disabled: {
        type: Boolean,
        default: false
    }
});

const theme = useCommonTheme(props);

</script>

<template>
<button>
    <coral-icon :icon="icon"></coral-icon>
</button>
</template>

<style lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";

:host {
    display: contents;
}

@shade: 0 10px 20px fade(black, 10%);

button {
    background-color: @color-arrow-bg-light--light;
    box-shadow: @shade;
}

</style>