<script setup lang="ts">
import { computed, onUnmounted, shallowRef, watch } from 'vue';
import { type Themed, themedDefaults } from '../../../common/component-props.ts';
import { useCommonTheme, useSlottedContent } from '../../../common/useful.ts';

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

<style lang="less">
@import '../../styling/figma-vars';
:host { display: block; container-type: inline-size; min-width: 0; font-size: @font-size-body; line-height: @font-line-height-body; }
.container {
    --surface: @color-base-light--light;
    --text: @color-text-dark--light;
    --accent: @color-text-highlight--light;
    --tint: @color-base-item-bg-4--light;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    color: var(--text);
    background: var(--tint);
    background-position: center;
    background-size: cover;
    border-radius: @border-radius-base;
    &.dark {
        --surface: @color-base-light--dark;
        --text: @color-text-dark--dark;
        --accent: @color-text-highlight--dark;
        --tint: @color-base-item-bg-4--dark;
    }
}
.content { display: flex; flex-direction: column; align-items: flex-start; gap: @padding-l-g; padding: @padding-l-g; }
.container:not(.dark) .content {
    background: url('https://b2ccdn.coral.ru/content/timer-bg/428_1.svg') center / cover no-repeat;
}
.text { display: grid; gap: @padding-s-m; }
.countdown {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: @padding-x-x-s;
    padding: @padding-l-g @padding-s-m;
    color: var(--accent);
    background: var(--surface);
    font-size: @font-size-k-v-title-m;
    font-variant-numeric: tabular-nums;
}
.item {
    display: grid;
    grid-template-columns: calc(var(--digits, 2) * 1ch);
    justify-items: center;
    flex-shrink: 0;
    gap: @padding-x-s;
    font-weight: @font-weight-bold;
}
.value, .colon { font-weight: @font-weight-bold; line-height: 1; }
.value { width: 100%; text-align: center; }
.colon { flex-shrink: 0; }
.label { width: max-content; color: var(--text); font-size: 14px; font-weight: normal; }
::slotted([slot='headline']) { margin: 0; color: var(--text); font-size: @font-size-heading-4; font-weight: @font-weight-semibold; line-height: @font-line-height-heading-4; text-wrap: balance; }
::slotted([slot='subline']) { margin: 0; color: var(--text); font-size: @font-size-body; line-height: @font-line-height-body; }
.link {
    display: flex;
    flex-shrink: 0;
    padding: 0 @padding-l-g @padding-l-g;
}
@container (min-width: 768px) {
    .countdown { background: transparent; justify-content: flex-start; padding: 0 @padding-l-g @padding-l-g; font-size: 52px; }
    .label { font-size: @font-size-heading-5; }
    .container:not(.dark) { background-image: url('https://b2ccdn.coral.ru/content/timer-bg/768_1.svg'); }
    .container:not(.dark) .content { background: none; }
}
@container (min-width: 1024px) {
    .container:not(.dark) { background-image: url('https://b2ccdn.coral.ru/content/timer-bg/1280_1.svg'); }
    .container { flex-direction: row; align-items: center; gap: @padding-l-g; padding: @padding-l-g; }
    .content { display: contents; }
    .text { flex: 1; }
    .countdown { padding: 0; }
    .link { padding: 0; }
}
@container (min-width: 1440px) {
    .container:not(.dark) { background-image: url('https://b2ccdn.coral.ru/content/timer-bg/1440_1.svg'); }
}
</style>
