<template>
<div class="coral-slide" part="base">
    <slot></slot>
</div>
</template>

<style lang="less">
:host {
    display: flex;
    min-width: 0;
    height: 100%;
}

.coral-slide {
    display: flex;
    flex: 1 1 auto;
    height: 100%;
    width: 100%;
}

::slotted(*) {
    flex: 1 1 auto;
    width: 100%;
    height: 100%;
}
</style>
