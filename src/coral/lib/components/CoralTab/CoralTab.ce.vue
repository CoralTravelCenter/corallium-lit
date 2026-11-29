<script setup lang="ts">
defineOptions({ inheritAttrs: false });
</script>

<template>
    <slot></slot>
</template>

<style>
:host { min-width: 0; }
:host(:not([hidden])) { display: block; }
</style>
