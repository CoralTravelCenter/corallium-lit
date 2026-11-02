<script setup lang="ts">
defineOptions({ inheritAttrs: false });
</script>

<template>
    <slot></slot>
</template>

<style>
:host { display: block; min-width: 0; }
</style>
