<script setup lang="ts">

import { type Themed, themedDefaults } from "../../../common/component-props.ts";
import { useCommonTheme } from "../../../common/useful.ts";
import { computed } from "vue";
import CoralNavButton from "./CoralNavButton.vue";

interface Props extends Themed {
    scale?: 'discrete' | 'continuous' | 'off'
    shifters?: 'on' | 'off'
}

const props = withDefaults(defineProps<Props>(), {
    ...themedDefaults,
    scale: 'discrete',
    shifters: 'on'
});

const theme = useCommonTheme(props);

const isShitersVisible = computed(() => props.shifters === 'on');

</script>

<template>
<div class="container">
    <div class="coral-pager">
        <coral-nav-button v-if="isShitersVisible" preset="left"></coral-nav-button>
        <div class="scale">
            pager scale
        </div>
        <coral-nav-button v-if="isShitersVisible" preset="right"></coral-nav-button>
    </div>
</div>
</template>

<style lang="less">
@import "../../styling/figma-vars";
@import "../../../common/mixins";

:host {
    display: contents;
}
.container {
    container-type: inline-size;
}
.coral-pager {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: @padding-base;
    .shift {
        flex: 0 0 auto;
    }
    .scale {
        //flex: 1 1 auto;
    }
}
</style>