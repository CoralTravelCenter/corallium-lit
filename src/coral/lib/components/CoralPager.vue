<script setup lang="ts">

</script>

<template>
<div class="container">
    <div class="coral-pager">
        <div class="scale">
            pager scale
        </div>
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
    align-items: center;
    .shift {
        flex: 0 0 auto;
    }
    .scale {
        flex: 1 1 auto;
    }
}
</style>