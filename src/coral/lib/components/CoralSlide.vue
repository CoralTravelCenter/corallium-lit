<template>
<div class="coral-slide" part="base">
    <slot></slot>
</div>
</template>

<style lang="less">
:host {
    display: flex;
    min-width: 0;
    width: 100%;
}

.coral-slide {
    display: flex;
    flex: 1 1 auto;
    min-width: 0;
    width: 100%;
}

::slotted(*) {
    flex: 1 1 auto;
    min-width: 0;
    width: 100%;
}

::slotted(coral-pictorial) {
    display: block;
}
</style>
