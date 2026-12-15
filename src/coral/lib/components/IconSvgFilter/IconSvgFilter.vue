<script setup lang="ts">
import { onMounted } from "vue";
import { makeSvgFilterId, useSvgFilter } from "../../../../common/useful.ts";

const props = defineProps<{ host: HTMLElement; target: HTMLElement }>();
const emit = defineEmits<{ 'update:filterId': [id: string] }>();
const filterId = makeSvgFilterId(props.host);
const { container, color } = useSvgFilter(props.host, () => props.target);

onMounted(() => emit('update:filterId', filterId));
</script>

<template>
    <Teleport :to="container">
        <!-- feFlood needs computed styles, even when the SVG occupies no space. -->
        <svg aria-hidden="true" width="0" height="0" style="position: absolute; pointer-events: none">
            <filter :id="filterId" color-interpolation-filters="sRGB">
                <feFlood :flood-color="color" result="tint" />
                <feComposite in="tint" in2="SourceAlpha" operator="in" />
            </filter>
        </svg>
    </Teleport>
</template>
