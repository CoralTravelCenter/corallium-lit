<script setup lang="ts">
import { computed, onUnmounted, shallowRef, watch } from 'vue';
import { type Themed, themedDefaults } from '../../../../common/component-props.ts';
import { useCommonTheme, useSlottedContent } from '../../../../common/useful.ts';

interface Props extends Themed { timer: string; }

const props = withDefaults(defineProps<Props>(), { ...themedDefaults });
const theme = useCommonTheme(props);
const slotted = useSlottedContent();
const timeLeft = shallowRef(0);
const dayDigits = shallowRef(2);
let interval: ReturnType<typeof setInterval> | undefined;

function stop() {
    clearInterval(interval);
    interval = undefined;
}

function deadline(value: string) {
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!dateOnly) return value.trim() ? Date.parse(value) : NaN;
    const [, year, month, day] = dateOnly;
    const date = new Date(0);
    date.setFullYear(Number(year), Number(month) - 1, Number(day));
    date.setHours(23, 59, 59, 999);
    if (date.getFullYear() !== Number(year) || date.getMonth() !== Number(month) - 1 || date.getDate() !== Number(day)) return NaN;
    return date.getTime();
}

watch(() => props.timer, (value) => {
    stop();
    const target = deadline(value ?? '');
    const update = () => {
        timeLeft.value = Number.isFinite(target) ? Math.max(0, target - Date.now()) : 0;
        if (!timeLeft.value) stop();
    };
    update();
    dayDigits.value = Math.max(2, String(Math.floor(Math.ceil(timeLeft.value / 1000) / 86400)).length);
    if (timeLeft.value) interval = setInterval(update, 1000);
}, { immediate: true });
onUnmounted(stop);

const remainingSeconds = computed(() => Math.ceil(timeLeft.value / 1000));
const pluralRules = new Intl.PluralRules('ru');
function plural(value: number, forms: [string, string, string]) {
    const form = pluralRules.select(value);
    return forms[form === 'one' ? 0 : form === 'few' ? 1 : 2];
}
const units = computed(() => {
    const seconds = remainingSeconds.value;
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor(seconds / 3600) % 24;
    return [
        { value: days, label: plural(days, ['день', 'дня', 'дней']) },
        { value: hours, label: plural(hours, ['час', 'часа', 'часов']) },
        { value: Math.floor(seconds / 60) % 60, label: 'мин' },
        { value: seconds % 60, label: 'сек' }
    ];
});
const timerLabel = computed(() => units.value.map(unit => `${unit.value} ${unit.label}`).join(' '));
</script>

<template>
    <div v-if="timeLeft > 0" class="container" :class="{ dark: theme === 'dark' }" part="container base">
        <div class="content" part="content">
            <div class="text" part="text-block">
                <slot name="headline"></slot>
                <slot name="subline"></slot>
            </div>
        </div>
        <div class="countdown" part="countdown-block" role="timer" :aria-label="timerLabel">
            <template v-for="(unit, index) in units" :key="index">
                <span v-if="index" class="colon" part="separator" aria-hidden="true">:</span>
                <div class="item" part="item" :style="index === 0 ? { '--digits': dayDigits } : undefined" aria-hidden="true">
                    <span class="value" part="value">{{ String(unit.value).padStart(2, '0') }}</span>
                    <span class="label" part="label">{{ unit.label }}</span>
                </div>
            </template>
        </div>
        <div v-if="slotted.link" class="link" part="link"><slot name="link"></slot></div>
    </div>
</template>

<style lang="less" src="./CoralTimer.less"></style>
