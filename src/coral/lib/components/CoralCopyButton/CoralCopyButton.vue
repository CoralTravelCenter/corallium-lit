<script setup lang="ts">
import { ref } from "vue";

const props = defineProps<{
    value: string | (() => string);
    label: string;
}>();

const emit = defineEmits<{ status: [message: string] }>();
const state = ref<"success" | "error">();
let copying = false;

async function copy() {
    if (copying) return;
    const value = typeof props.value === "function" ? props.value() : props.value;
    if (!value) return;

    copying = true;
    state.value = undefined;
    emit("status", "");
    try {
        await navigator.clipboard.writeText(value);
        state.value = "success";
        emit("status", "Скопировано");
    } catch {
        state.value = "error";
        emit("status", "Не удалось скопировать");
    } finally {
        copying = false;
    }
}
</script>

<template>
    <button type="button" class="copy-button" :aria-label="label" :data-copy-state="state" @click="copy">
        <coral-icon icon="ui--copy--regular" icon-size="16px" symbol-size="16px"
                    fore-color="currentColor" back-color="transparent" aria-hidden="true"></coral-icon>
    </button>
</template>
